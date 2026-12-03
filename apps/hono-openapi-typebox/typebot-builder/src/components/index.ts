import { Type, type Static } from 'typebox'

export const StartSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('start'),
    label: Type.String(),
  },
  { ref: 'Start' },
)

export type Start = Static<typeof StartSchema>

export const TextSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('text'),
    content: Type.Optional(
      Type.Object({
        html: Type.Optional(Type.String()),
        richText: Type.Optional(Type.Array(Type.Any())),
        plainText: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Text' },
)

export type Text = Static<typeof TextSchema>

export const ImageSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('image'),
    content: Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        clickLink: Type.Optional(
          Type.Object({ url: Type.Optional(Type.String()), alt: Type.Optional(Type.String()) }),
        ),
      }),
    ),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const VideoSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('video'),
    content: Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('url'),
            Type.Literal('youtube'),
            Type.Literal('vimeo'),
            Type.Literal('tiktok'),
            Type.Literal('gumlet'),
          ]),
        ),
        height: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        aspectRatio: Type.Optional(Type.String()),
        maxWidth: Type.Optional(Type.String()),
        queryParamsStr: Type.Optional(Type.String()),
        areControlsDisplayed: Type.Optional(Type.Boolean()),
        isAutoplayEnabled: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const EmbedSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('embed'),
    content: Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        height: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        waitForEvent: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String()),
            saveDataInVariableId: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
  },
  { ref: 'Embed' },
)

export type Embed = Static<typeof EmbedSchema>

export const AudioSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('audio'),
    content: Type.Optional(
      Type.Object({
        url: Type.Optional(Type.String()),
        isAutoplayEnabled: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Audio' },
)

export type Audio = Static<typeof AudioSchema>

export const TextInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('text input'),
    options: Type.Optional(
      Type.Object({
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        variableId: Type.Optional(Type.String()),
        isLong: Type.Optional(Type.Boolean()),
        inputMode: Type.Optional(
          Type.Union([
            Type.Literal('text'),
            Type.Literal('decimal'),
            Type.Literal('numeric'),
            Type.Literal('tel'),
            Type.Literal('search'),
            Type.Literal('email'),
            Type.Literal('url'),
          ]),
        ),
        audioClip: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            saveVariableId: Type.Optional(Type.String()),
            visibility: Type.Optional(
              Type.Union([Type.Literal('Auto'), Type.Literal('Public'), Type.Literal('Private')]),
            ),
          }),
        ),
        attachments: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            saveVariableId: Type.Optional(Type.String()),
            visibility: Type.Optional(
              Type.Union([Type.Literal('Auto'), Type.Literal('Public'), Type.Literal('Private')]),
            ),
          }),
        ),
      }),
    ),
  },
  { ref: 'TextInput' },
)

export type TextInput = Static<typeof TextInputSchema>

export const EmailInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('email input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        retryMessageContent: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'EmailInput' },
)

export type EmailInput = Static<typeof EmailInputSchema>

export const NumberInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('number input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        min: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        max: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        step: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        locale: Type.Optional(Type.String({ pattern: '^[a-z]{2}(-[A-Z]{2})?$' })),
        style: Type.Optional(
          Type.Union([
            Type.Literal('decimal'),
            Type.Literal('currency'),
            Type.Literal('percent'),
            Type.Literal('unit'),
          ]),
        ),
        currency: Type.Optional(Type.String()),
        unit: Type.Optional(
          Type.Union([
            Type.Literal('acre'),
            Type.Literal('bit'),
            Type.Literal('byte'),
            Type.Literal('celsius'),
            Type.Literal('centimeter'),
            Type.Literal('day'),
            Type.Literal('degree'),
            Type.Literal('fahrenheit'),
            Type.Literal('fluid-ounce'),
            Type.Literal('foot'),
            Type.Literal('gallon'),
            Type.Literal('gigabit'),
            Type.Literal('gigabyte'),
            Type.Literal('gram'),
            Type.Literal('hectare'),
            Type.Literal('hour'),
            Type.Literal('inch'),
            Type.Literal('kilobit'),
            Type.Literal('kilobyte'),
            Type.Literal('kilogram'),
            Type.Literal('kilometer'),
            Type.Literal('liter'),
            Type.Literal('megabit'),
            Type.Literal('megabyte'),
            Type.Literal('meter'),
            Type.Literal('microsecond'),
            Type.Literal('mile'),
            Type.Literal('mile-scandinavian'),
            Type.Literal('milliliter'),
            Type.Literal('millimeter'),
            Type.Literal('millisecond'),
            Type.Literal('minute'),
            Type.Literal('month'),
            Type.Literal('nanosecond'),
            Type.Literal('ounce'),
            Type.Literal('percent'),
            Type.Literal('petabyte'),
            Type.Literal('pound'),
            Type.Literal('second'),
            Type.Literal('stone'),
            Type.Literal('terabit'),
            Type.Literal('terabyte'),
            Type.Literal('week'),
            Type.Literal('yard'),
            Type.Literal('year'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'NumberInput' },
)

export type NumberInput = Static<typeof NumberInputSchema>

export const UrlInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('url input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        retryMessageContent: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'UrlInput' },
)

export type UrlInput = Static<typeof UrlInputSchema>

export const PhoneNumberInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('phone number input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        retryMessageContent: Type.Optional(Type.String()),
        defaultCountryCode: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'PhoneNumberInput' },
)

export type PhoneNumberInput = Static<typeof PhoneNumberInputSchema>

export const DateInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('date input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(
          Type.Object({
            button: Type.Optional(Type.String()),
            from: Type.Optional(Type.String()),
            to: Type.Optional(Type.String()),
            separator: Type.Optional(
              Type.String({
                description:
                  "Word joining the start and end date in the submitted range value, e.g. the 'to' in '01/01/2024 to 05/01/2024'",
              }),
            ),
          }),
        ),
        hasTime: Type.Optional(Type.Boolean()),
        isRange: Type.Optional(Type.Boolean()),
        format: Type.Optional(
          Type.String({
            description: 'Format of the string is based on Unicode Technical Standard #35',
          }),
        ),
        min: Type.Optional(Type.String()),
        max: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'DateInput' },
)

export type DateInput = Static<typeof DateInputSchema>

export const TimeInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('time input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        labels: Type.Optional(Type.Object({ button: Type.Optional(Type.String()) })),
        format: Type.Optional(
          Type.String({
            description: 'Format of the string is based on Unicode Technical Standard #35',
          }),
        ),
      }),
    ),
  },
  { ref: 'TimeInput' },
)

export type TimeInput = Static<typeof TimeInputSchema>

export const PaymentInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('payment input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        provider: Type.Optional(Type.Literal('Stripe')),
        labels: Type.Optional(
          Type.Object({
            button: Type.Optional(Type.String()),
            success: Type.Optional(Type.String()),
          }),
        ),
        additionalInformation: Type.Optional(
          Type.Object({
            description: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            phoneNumber: Type.Optional(Type.String()),
            address: Type.Optional(
              Type.Object({
                country: Type.Optional(Type.String()),
                line1: Type.Optional(Type.String()),
                line2: Type.Optional(Type.String()),
                state: Type.Optional(Type.String()),
                city: Type.Optional(Type.String()),
                postalCode: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        credentialsId: Type.Optional(Type.String()),
        currency: Type.Optional(Type.String()),
        amount: Type.Optional(Type.String()),
        retryMessageContent: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'PaymentInput' },
)

export type PaymentInput = Static<typeof PaymentInputSchema>

export const RatingInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('rating input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        buttonType: Type.Optional(Type.Union([Type.Literal('Icons'), Type.Literal('Numbers')])),
        length: Type.Optional(Type.Number()),
        startsAt: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        labels: Type.Optional(
          Type.Object({
            left: Type.Optional(Type.String()),
            right: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
          }),
        ),
        customIcon: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            svg: Type.Optional(Type.String()),
          }),
        ),
        isOneClickSubmitEnabled: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'RatingInput' },
)

export type RatingInput = Static<typeof RatingInputSchema>

export const CardsSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('cards'),
    items: Type.Array(
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        options: Type.Optional(
          Type.Object({
            displayCondition: Type.Optional(
              Type.Object({
                isEnabled: Type.Optional(Type.Boolean()),
                condition: Type.Optional(
                  Type.Object({
                    logicalOperator: Type.Optional(
                      Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                    ),
                    comparisons: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          comparisonOperator: Type.Optional(
                            Type.Union([
                              Type.Literal('Equal to'),
                              Type.Literal('Not equal'),
                              Type.Literal('Contains'),
                              Type.Literal('Does not contain'),
                              Type.Literal('Greater than'),
                              Type.Literal('Greater or equal to'),
                              Type.Literal('Less than'),
                              Type.Literal('Less or equal to'),
                              Type.Literal('Is set'),
                              Type.Literal('Is empty'),
                              Type.Literal('Starts with'),
                              Type.Literal('Ends with'),
                              Type.Literal('Matches regex'),
                              Type.Literal('Does not match regex'),
                            ]),
                          ),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              }),
            ),
            internalValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          }),
        ),
        imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        paths: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              text: Type.Optional(Type.String()),
              outgoingEdgeId: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        saveResponseMapping: Type.Optional(
          Type.Array(
            Type.Object({
              field: Type.Optional(
                Type.Union([
                  Type.Literal('Image URL'),
                  Type.Literal('Title'),
                  Type.Literal('Description'),
                  Type.Literal('Button'),
                  Type.Literal('Internal Value'),
                ]),
              ),
              variableId: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'Cards' },
)

export type Cards = Static<typeof CardsSchema>

export const ChoiceInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('choice input'),
    items: Type.Array(
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
        displayCondition: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            condition: Type.Optional(
              Type.Object({
                logicalOperator: Type.Optional(
                  Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                ),
                comparisons: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      variableId: Type.Optional(Type.String()),
                      comparisonOperator: Type.Optional(
                        Type.Union([
                          Type.Literal('Equal to'),
                          Type.Literal('Not equal'),
                          Type.Literal('Contains'),
                          Type.Literal('Does not contain'),
                          Type.Literal('Greater than'),
                          Type.Literal('Greater or equal to'),
                          Type.Literal('Less than'),
                          Type.Literal('Less or equal to'),
                          Type.Literal('Is set'),
                          Type.Literal('Is empty'),
                          Type.Literal('Starts with'),
                          Type.Literal('Ends with'),
                          Type.Literal('Matches regex'),
                          Type.Literal('Does not match regex'),
                        ]),
                      ),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        isMultipleChoice: Type.Optional(Type.Boolean()),
        buttonLabel: Type.Optional(Type.String()),
        dynamicVariableId: Type.Optional(Type.String()),
        isSearchable: Type.Optional(Type.Boolean()),
        searchInputPlaceholder: Type.Optional(Type.String()),
        areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'ChoiceInput' },
)

export type ChoiceInput = Static<typeof ChoiceInputSchema>

export const FileInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('file input'),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        isRequired: Type.Optional(Type.Boolean()),
        isMultipleAllowed: Type.Optional(Type.Boolean()),
        labels: Type.Optional(
          Type.Object({
            placeholder: Type.Optional(Type.String()),
            button: Type.Optional(Type.String()),
            clear: Type.Optional(Type.String()),
            skip: Type.Optional(Type.String()),
            success: Type.Optional(
              Type.Object({
                single: Type.Optional(Type.String()),
                multiple: Type.Optional(Type.String()),
              }),
            ),
          }),
        ),
        allowedFileTypes: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            types: Type.Optional(Type.Array(Type.String())),
          }),
        ),
        capture: Type.Optional(Type.Union([Type.Literal('environment'), Type.Literal('user')])),
        visibility: Type.Optional(
          Type.Union([Type.Literal('Auto'), Type.Literal('Public'), Type.Literal('Private')]),
        ),
      }),
    ),
  },
  { ref: 'FileInput' },
)

export type FileInput = Static<typeof FileInputSchema>

export const PictureChoiceInputSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('picture choice input'),
    items: Type.Array(
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        pictureSrc: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        value: Type.Optional(Type.String()),
        displayCondition: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            condition: Type.Optional(
              Type.Object({
                logicalOperator: Type.Optional(
                  Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                ),
                comparisons: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      variableId: Type.Optional(Type.String()),
                      comparisonOperator: Type.Optional(
                        Type.Union([
                          Type.Literal('Equal to'),
                          Type.Literal('Not equal'),
                          Type.Literal('Contains'),
                          Type.Literal('Does not contain'),
                          Type.Literal('Greater than'),
                          Type.Literal('Greater or equal to'),
                          Type.Literal('Less than'),
                          Type.Literal('Less or equal to'),
                          Type.Literal('Is set'),
                          Type.Literal('Is empty'),
                          Type.Literal('Starts with'),
                          Type.Literal('Ends with'),
                          Type.Literal('Matches regex'),
                          Type.Literal('Does not match regex'),
                        ]),
                      ),
                      value: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    options: Type.Optional(
      Type.Object({
        variableId: Type.Optional(Type.String()),
        isMultipleChoice: Type.Optional(Type.Boolean()),
        isSearchable: Type.Optional(Type.Boolean()),
        buttonLabel: Type.Optional(Type.String()),
        searchInputPlaceholder: Type.Optional(Type.String()),
        dynamicItems: Type.Optional(
          Type.Object({
            isEnabled: Type.Optional(Type.Boolean()),
            titlesVariableId: Type.Optional(Type.String()),
            descriptionsVariableId: Type.Optional(Type.String()),
            pictureSrcsVariableId: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
  },
  { ref: 'PictureChoiceInput' },
)

export type PictureChoiceInput = Static<typeof PictureChoiceInputSchema>

export const CodeSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Code'),
    options: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String()),
        content: Type.Optional(Type.String()),
        isExecutedOnClient: Type.Optional(Type.Boolean()),
        shouldExecuteInParentContext: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Code' },
)

export type Code = Static<typeof CodeSchema>

export const RedirectSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Redirect'),
    options: Type.Optional(
      Type.Object({ url: Type.Optional(Type.String()), isNewTab: Type.Optional(Type.Boolean()) }),
    ),
  },
  { ref: 'Redirect' },
)

export type Redirect = Static<typeof RedirectSchema>

export const CustomSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    expressionToEvaluate: Type.Optional(Type.String()),
    isCode: Type.Optional(Type.Boolean()),
    expressionDescription: Type.Optional(Type.String()),
    saveErrorInVariableId: Type.Optional(Type.String()),
    type: Type.Literal('Custom'),
  },
  { ref: 'Custom' },
)

export type Custom = Static<typeof CustomSchema>

export const NowSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([Type.Literal('Now'), Type.Literal('Yesterday'), Type.Literal('Tomorrow')]),
    timeZone: Type.Optional(Type.String()),
  },
  { ref: 'Now' },
)

export type Now = Static<typeof NowSchema>

export const TodaySchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'Today' },
)

export type Today = Static<typeof TodaySchema>

export const MapItemWithSameIndexSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Literal('Map item with same index'),
    mapListItemParams: Type.Optional(
      Type.Object({
        baseItemVariableId: Type.Optional(Type.String()),
        baseListVariableId: Type.Optional(Type.String()),
        targetListVariableId: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'MapItemWithSameIndex' },
)

export type MapItemWithSameIndex = Static<typeof MapItemWithSameIndexSchema>

export const AppendValuesSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Literal('Append value(s)'),
    item: Type.Optional(Type.String()),
  },
  { ref: 'AppendValues' },
)

export type AppendValues = Static<typeof AppendValuesSchema>

export const PopSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([Type.Literal('Pop'), Type.Literal('Shift')]),
    saveItemInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'Pop' },
)

export type Pop = Static<typeof PopSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SetVariableSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Set variable'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          variableId: Type.Optional(Type.String()),
          isExecutedOnClient: Type.Optional(Type.Boolean()),
          expressionToEvaluate: Type.Optional(Type.String()),
          isCode: Type.Optional(Type.Boolean()),
          expressionDescription: Type.Optional(Type.String()),
          saveErrorInVariableId: Type.Optional(Type.String()),
          type: Type.Optional(Type.Any()),
        }),
        CustomSchema,
        NowSchema,
        TodaySchema,
        MapItemWithSameIndexSchema,
        AppendValuesSchema,
        PopSchema,
      ]),
    ),
  },
  { ref: 'SetVariable' },
)

export type SetVariable = Static<typeof SetVariableSchema>

export const TypebotLinkSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Typebot link'),
    options: Type.Optional(
      Type.Object({
        typebotId: Type.Optional(Type.String()),
        groupId: Type.Optional(Type.String()),
        mergeResults: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'TypebotLink' },
)

export type TypebotLink = Static<typeof TypebotLinkSchema>

export const WaitSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Wait'),
    options: Type.Optional(
      Type.Object({
        secondsToWaitFor: Type.Optional(Type.String()),
        shouldPause: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Wait' },
)

export type Wait = Static<typeof WaitSchema>

export const JumpSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Jump'),
    options: Type.Optional(
      Type.Object({ groupId: Type.Optional(Type.String()), blockId: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'Jump' },
)

export type Jump = Static<typeof JumpSchema>

export const ReturnSchema = Type.Object(
  { id: Type.String(), outgoingEdgeId: Type.Optional(Type.String()), type: Type.Literal('Return') },
  { ref: 'Return' },
)

export type Return = Static<typeof ReturnSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ConditionSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Condition'),
    items: Type.Array(
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        content: Type.Optional(
          Type.Object({
            logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
            comparisons: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  variableId: Type.Optional(Type.String()),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    options: Type.Optional(Type.Any()),
  },
  { ref: 'Condition' },
)

export type Condition = Static<typeof ConditionSchema>

export const AbTestSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('AB test'),
    items: Type.Tuple([
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        path: Type.Literal('a'),
      }),
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        path: Type.Literal('b'),
      }),
    ]),
    options: Type.Optional(
      Type.Object({ aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })) }),
    ),
  },
  { ref: 'AbTest' },
)

export type AbTest = Static<typeof AbTestSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('webhook'),
    options: Type.Optional(
      Type.Object({
        responseVariableMapping: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              bodyPath: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ChatwootSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Chatwoot'),
    options: Type.Optional(
      Type.Object({
        task: Type.Optional(
          Type.Union([Type.Literal('Show widget'), Type.Literal('Close widget')]),
        ),
        baseUrl: Type.Optional(Type.String()),
        websiteToken: Type.Optional(Type.String()),
        user: Type.Optional(
          Type.Object({
            id: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            avatarUrl: Type.Optional(Type.String()),
            phoneNumber: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
  },
  { ref: 'Chatwoot' },
)

export type Chatwoot = Static<typeof ChatwootSchema>

export const GoogleAnalyticsSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Google Analytics'),
    options: Type.Optional(
      Type.Object({
        trackingId: Type.Optional(Type.String()),
        category: Type.Optional(Type.String()),
        action: Type.Optional(Type.String()),
        label: Type.Optional(Type.String()),
        value: Type.Optional(Type.Union([Type.String(), Type.Number()])),
        sendTo: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'GoogleAnalytics' },
)

export type GoogleAnalytics = Static<typeof GoogleAnalyticsSchema>

export const CreateChatCompletionSchema = Type.Object(
  {
    task: Type.Literal('Create chat completion'),
    model: Type.Optional(Type.String()),
    messages: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            id: Type.String(),
            role: Type.Optional(
              Type.Union([Type.Literal('system'), Type.Literal('user'), Type.Literal('assistant')]),
            ),
            content: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
          }),
          Type.Object({
            id: Type.String(),
            role: Type.Literal('Messages sequence ✨'),
            content: Type.Optional(
              Type.Object({
                assistantMessagesVariableId: Type.Optional(Type.String()),
                userMessagesVariableId: Type.Optional(Type.String()),
              }),
            ),
          }),
          Type.Object({
            id: Type.String(),
            role: Type.Literal('Dialogue'),
            dialogueVariableId: Type.Optional(Type.String()),
            startsBy: Type.Optional(Type.Union([Type.Literal('user'), Type.Literal('assistant')])),
          }),
        ]),
      ),
    ),
    advancedSettings: Type.Optional(
      Type.Object({ temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])) }),
    ),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          valueToExtract: Type.Union([
            Type.Literal('Message content'),
            Type.Literal('Total tokens'),
            Type.Literal('Prompt tokens'),
            Type.Literal('Completion tokens'),
          ]),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
    credentialsId: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
  },
  { ref: 'CreateChatCompletion' },
)

export type CreateChatCompletion = Static<typeof CreateChatCompletionSchema>

export const CreateImageSchema = Type.Object(
  {
    task: Type.Literal('Create image'),
    prompt: Type.Optional(Type.String()),
    advancedOptions: Type.Object({
      size: Type.Optional(
        Type.Union([Type.Literal('256x256'), Type.Literal('512x512'), Type.Literal('1024x1024')]),
      ),
    }),
    responseMapping: Type.Array(
      Type.Object({
        id: Type.String(),
        valueToExtract: Type.Literal('Image URL'),
        variableId: Type.Optional(Type.String()),
      }),
    ),
    credentialsId: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
  },
  { ref: 'CreateImage' },
)

export type CreateImage = Static<typeof CreateImageSchema>

export const CreateSpeechSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
    task: Type.Literal('Create speech'),
    model: Type.Optional(Type.String()),
    input: Type.Optional(Type.String()),
    voice: Type.Optional(
      Type.Union([
        Type.Literal('alloy'),
        Type.Literal('echo'),
        Type.Literal('fable'),
        Type.Literal('onyx'),
        Type.Literal('nova'),
        Type.Literal('shimmer'),
      ]),
    ),
    saveUrlInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'CreateSpeech' },
)

export type CreateSpeech = Static<typeof CreateSpeechSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OpenaiSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('OpenAI'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          task: Type.Optional(Type.Any()),
          credentialsId: Type.Optional(Type.String()),
          baseUrl: Type.Optional(Type.String()),
          apiVersion: Type.Optional(Type.String()),
        }),
        CreateChatCompletionSchema,
        CreateImageSchema,
        CreateSpeechSchema,
      ]),
    ),
  },
  { ref: 'Openai' },
)

export type Openai = Static<typeof OpenaiSchema>

export const EmailSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Email'),
    options: Type.Optional(
      Type.Object({
        credentialsId: Type.Optional(Type.String()),
        isCustomBody: Type.Optional(Type.Boolean()),
        isBodyCode: Type.Optional(Type.Boolean()),
        recipients: Type.Optional(Type.Array(Type.String())),
        subject: Type.Optional(Type.String()),
        body: Type.Optional(Type.String()),
        replyTo: Type.Optional(Type.String()),
        cc: Type.Optional(Type.Array(Type.String())),
        bcc: Type.Optional(Type.Array(Type.String())),
        attachmentsVariableId: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Email' },
)

export type Email = Static<typeof EmailSchema>

export const LeadSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Lead' },
)

export type Lead = Static<typeof LeadSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PixelSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Pixel'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          pixelId: Type.Optional(Type.String()),
          isInitSkip: Type.Optional(Type.Boolean()),
          params: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                key: Type.Optional(Type.String()),
                value: Type.Optional(Type.Any()),
              }),
            ),
          ),
          eventType: Type.Optional(Type.Any()),
        }),
        LeadSchema,
        Type.Object({
          pixelId: Type.Optional(Type.String()),
          isInitSkip: Type.Optional(Type.Boolean()),
          params: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String(),
                key: Type.Optional(Type.String()),
                value: Type.Optional(Type.Any()),
              }),
            ),
          ),
          eventType: Type.Literal('Custom'),
          name: Type.Optional(Type.String()),
        }),
      ]),
    ),
  },
  { ref: 'Pixel' },
)

export type Pixel = Static<typeof PixelSchema>

export const GetDataFromSheetSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    sheetId: Type.Optional(Type.String()),
    spreadsheetId: Type.Optional(Type.String()),
    action: Type.Literal('Get data from sheet'),
    filter: Type.Optional(
      Type.Object({
        comparisons: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              column: Type.Optional(Type.String()),
              comparisonOperator: Type.Optional(
                Type.Union([
                  Type.Literal('Equal to'),
                  Type.Literal('Not equal'),
                  Type.Literal('Contains'),
                  Type.Literal('Does not contain'),
                  Type.Literal('Greater than'),
                  Type.Literal('Greater or equal to'),
                  Type.Literal('Less than'),
                  Type.Literal('Less or equal to'),
                  Type.Literal('Is set'),
                  Type.Literal('Is empty'),
                  Type.Literal('Starts with'),
                  Type.Literal('Ends with'),
                  Type.Literal('Matches regex'),
                  Type.Literal('Does not match regex'),
                ]),
              ),
              value: Type.Optional(Type.String()),
            }),
          ),
        ),
        logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
      }),
    ),
    cellsToExtract: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String()),
          id: Type.String(),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
    totalRowsToExtract: Type.Optional(
      Type.Union([
        Type.Literal('All'),
        Type.Literal('First'),
        Type.Literal('Last'),
        Type.Literal('Random'),
      ]),
    ),
  },
  { ref: 'GetDataFromSheet' },
)

export type GetDataFromSheet = Static<typeof GetDataFromSheetSchema>

export const InsertARowSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    sheetId: Type.Optional(Type.String()),
    spreadsheetId: Type.Optional(Type.String()),
    action: Type.Literal('Insert a row'),
    cellsToInsert: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
  },
  { ref: 'InsertARow' },
)

export type InsertARow = Static<typeof InsertARowSchema>

export const UpdateARowSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    sheetId: Type.Optional(Type.String()),
    spreadsheetId: Type.Optional(Type.String()),
    action: Type.Literal('Update a row'),
    cellsToUpsert: Type.Optional(
      Type.Array(
        Type.Object({
          column: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
          id: Type.String(),
        }),
      ),
    ),
    filter: Type.Optional(
      Type.Object({
        comparisons: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              column: Type.Optional(Type.String()),
              comparisonOperator: Type.Optional(
                Type.Union([
                  Type.Literal('Equal to'),
                  Type.Literal('Not equal'),
                  Type.Literal('Contains'),
                  Type.Literal('Does not contain'),
                  Type.Literal('Greater than'),
                  Type.Literal('Greater or equal to'),
                  Type.Literal('Less than'),
                  Type.Literal('Less or equal to'),
                  Type.Literal('Is set'),
                  Type.Literal('Is empty'),
                  Type.Literal('Starts with'),
                  Type.Literal('Ends with'),
                  Type.Literal('Matches regex'),
                  Type.Literal('Does not match regex'),
                ]),
              ),
              value: Type.Optional(Type.String()),
            }),
          ),
        ),
        logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
      }),
    ),
  },
  { ref: 'UpdateARow' },
)

export type UpdateARow = Static<typeof UpdateARowSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GoogleSheetsSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Google Sheets'),
    options: Type.Optional(
      Type.Union([
        GetDataFromSheetSchema,
        InsertARowSchema,
        UpdateARowSchema,
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          sheetId: Type.Optional(Type.String()),
          spreadsheetId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
      ]),
    ),
  },
  { ref: 'GoogleSheets' },
)

export type GoogleSheets = Static<typeof GoogleSheetsSchema>

export const MakeComSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Make.com'),
    options: Type.Optional(
      Type.Object({
        variablesForTest: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              value: Type.Optional(Type.String()),
            }),
          ),
        ),
        responseVariableMapping: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              bodyPath: Type.Optional(Type.String()),
            }),
          ),
        ),
        isCustomBody: Type.Optional(Type.Boolean()),
        isExecutedOnClient: Type.Optional(Type.Boolean()),
        webhook: Type.Optional(
          Type.Object({
            queryParams: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            headers: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            method: Type.Optional(
              Type.Union([
                Type.Literal('POST'),
                Type.Literal('GET'),
                Type.Literal('PUT'),
                Type.Literal('DELETE'),
                Type.Literal('PATCH'),
                Type.Literal('HEAD'),
                Type.Literal('CONNECT'),
                Type.Literal('OPTIONS'),
                Type.Literal('TRACE'),
              ]),
            ),
            url: Type.Optional(Type.String()),
            body: Type.Optional(Type.String()),
          }),
        ),
        timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
        proxyCredentialsId: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Make.com' },
)

export type MakeCom = Static<typeof MakeComSchema>

export const PabblySchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Pabbly'),
    options: Type.Optional(
      Type.Object({
        variablesForTest: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              value: Type.Optional(Type.String()),
            }),
          ),
        ),
        responseVariableMapping: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              bodyPath: Type.Optional(Type.String()),
            }),
          ),
        ),
        isCustomBody: Type.Optional(Type.Boolean()),
        isExecutedOnClient: Type.Optional(Type.Boolean()),
        webhook: Type.Optional(
          Type.Object({
            queryParams: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            headers: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            method: Type.Optional(
              Type.Union([
                Type.Literal('POST'),
                Type.Literal('GET'),
                Type.Literal('PUT'),
                Type.Literal('DELETE'),
                Type.Literal('PATCH'),
                Type.Literal('HEAD'),
                Type.Literal('CONNECT'),
                Type.Literal('OPTIONS'),
                Type.Literal('TRACE'),
              ]),
            ),
            url: Type.Optional(Type.String()),
            body: Type.Optional(Type.String()),
          }),
        ),
        timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
        proxyCredentialsId: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Pabbly' },
)

export type Pabbly = Static<typeof PabblySchema>

export const ZapierSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('Zapier'),
    options: Type.Optional(
      Type.Object({
        variablesForTest: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              value: Type.Optional(Type.String()),
            }),
          ),
        ),
        responseVariableMapping: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.String(),
              variableId: Type.Optional(Type.String()),
              bodyPath: Type.Optional(Type.String()),
            }),
          ),
        ),
        isCustomBody: Type.Optional(Type.Boolean()),
        isExecutedOnClient: Type.Optional(Type.Boolean()),
        webhook: Type.Optional(
          Type.Object({
            queryParams: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            headers: Type.Optional(
              Type.Array(
                Type.Object({
                  id: Type.String(),
                  key: Type.Optional(Type.String()),
                  value: Type.Optional(Type.String()),
                }),
              ),
            ),
            method: Type.Optional(
              Type.Union([
                Type.Literal('POST'),
                Type.Literal('GET'),
                Type.Literal('PUT'),
                Type.Literal('DELETE'),
                Type.Literal('PATCH'),
                Type.Literal('HEAD'),
                Type.Literal('CONNECT'),
                Type.Literal('OPTIONS'),
                Type.Literal('TRACE'),
              ]),
            ),
            url: Type.Optional(Type.String()),
            body: Type.Optional(Type.String()),
          }),
        ),
        timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
        proxyCredentialsId: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Zapier' },
)

export type Zapier = Static<typeof ZapierSchema>

export const AskAssistantSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Ask Assistant'),
    assistantId: Type.Optional(Type.String()),
    threadVariableId: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    functions: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), code: Type.Optional(Type.String()) }),
      ),
    ),
    additionalInstructions: Type.Optional(Type.String()),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Union([Type.Literal('Message'), Type.Literal('Thread ID')])),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
    threadId: Type.Optional(Type.String()),
  },
  { ref: 'AskAssistant' },
)

export type AskAssistant = Static<typeof AskAssistantSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const AskModelSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Ask Model'),
    model: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    instructions: Type.Optional(Type.String()),
    responseIdVariableId: Type.Optional(Type.String()),
    fileSearchVectorStoreIds: Type.Optional(Type.Array(Type.String())),
    fileSearchMaxNumResults: Type.Optional(Type.Union([Type.String(), Type.Number()])),
    fileSearchScoreThreshold: Type.Optional(Type.Union([Type.String(), Type.Number()])),
    webSearchEnabled: Type.Optional(Type.Boolean()),
    codeInterpreterEnabled: Type.Optional(Type.Boolean()),
    functions: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          parameters: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('string'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  required: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('number'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  required: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('boolean'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  required: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('enum'),
                  values: Type.Optional(Type.Array(Type.String())),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  required: Type.Optional(Type.Boolean()),
                }),
              ]),
            ),
          ),
          code: Type.Optional(Type.String()),
        }),
      ),
    ),
    temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Union([Type.Literal('Message'), Type.Literal('Response ID')])),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'AskModel' },
)

export type AskModel = Static<typeof AskModelSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GenerateVariablesSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Generate variables'),
    model: Type.Optional(Type.String()),
    prompt: Type.Optional(Type.String()),
    variablesToExtract: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({ type: Type.Optional(Type.Any()) }),
          Type.Object({
            type: Type.Literal('string'),
            variableId: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            isRequired: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            type: Type.Literal('number'),
            variableId: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            isRequired: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            type: Type.Literal('boolean'),
            variableId: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            isRequired: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            type: Type.Literal('array'),
            variableId: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            isRequired: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            type: Type.Literal('enum'),
            values: Type.Optional(Type.Array(Type.String())),
            variableId: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            isRequired: Type.Optional(Type.Boolean()),
          }),
        ]),
      ),
    ),
  },
  { ref: 'GenerateVariables' },
)

export type GenerateVariables = Static<typeof GenerateVariablesSchema>

export const CreateTranscriptionSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String()),
    apiVersion: Type.Optional(Type.String()),
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Create transcription'),
    url: Type.Optional(Type.String()),
    model: Type.Optional(Type.String()),
    prompt: Type.Optional(Type.String()),
    transcriptionVariableId: Type.Optional(Type.String()),
  },
  { ref: 'CreateTranscription' },
)

export type CreateTranscription = Static<typeof CreateTranscriptionSchema>

export const BookEventSchema = Type.Object(
  {
    baseUrl: Type.Optional(Type.String()),
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Book event'),
    link: Type.Optional(Type.String()),
    layout: Type.Optional(
      Type.Union([Type.Literal('Month'), Type.Literal('Weekly'), Type.Literal('Columns')]),
    ),
    name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    additionalNotes: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    anyPrefilledInformations: Type.Optional(
      Type.Array(
        Type.Object({
          questionId: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
        }),
      ),
    ),
    saveBookedDateInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'BookEvent' },
)

export type BookEvent = Static<typeof BookEventSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CalComSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('cal-com'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          baseUrl: Type.Optional(Type.String()),
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        BookEventSchema,
      ]),
    ),
  },
  { ref: 'CalCom' },
)

export type CalCom = Static<typeof CalComSchema>

export const SendMessageSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Send Message'),
    botId: Type.Optional(Type.String()),
    threadId: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Union([Type.Literal('Message'), Type.Literal('Thread ID')])),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SendMessage' },
)

export type SendMessage = Static<typeof SendMessageSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ChatNodeSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('chat-node'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        SendMessageSchema,
      ]),
    ),
  },
  { ref: 'ChatNode' },
)

export type ChatNode = Static<typeof ChatNodeSchema>

export const GenerateAQrCodeSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Generate a QR Code'),
    data: Type.Optional(Type.String()),
    saveUrlInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'GenerateAQrCode' },
)

export type GenerateAQrCode = Static<typeof GenerateAQrCodeSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const QrCodeSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('qr-code'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        GenerateAQrCodeSchema,
      ]),
    ),
  },
  { ref: 'QrCode' },
)

export type QrCode = Static<typeof QrCodeSchema>

export const CreateChatMessageSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Create Chat Message'),
    query: Type.Optional(Type.String()),
    conversationVariableId: Type.Optional(Type.String()),
    user: Type.Optional(Type.String()),
    inputs: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(
            Type.Union([
              Type.Literal('Answer'),
              Type.Literal('Total Tokens'),
              Type.Literal('Message content'),
              Type.Literal('Total tokens'),
              Type.Literal('Prompt tokens'),
              Type.Literal('Completion tokens'),
            ]),
          ),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'CreateChatMessage' },
)

export type CreateChatMessage = Static<typeof CreateChatMessageSchema>

export const QueryKnowledgeBaseSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Query Knowledge Base'),
    datasetId: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Literal('Retrieved chunks')),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'QueryKnowledgeBase' },
)

export type QueryKnowledgeBase = Static<typeof QueryKnowledgeBaseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DifyAiSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('dify-ai'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        CreateChatMessageSchema,
        QueryKnowledgeBaseSchema,
      ]),
    ),
  },
  { ref: 'DifyAi' },
)

export type DifyAi = Static<typeof DifyAiSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const MistralSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('mistral'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Generate variables'),
          model: Type.Optional(Type.String()),
          prompt: Type.Optional(Type.String()),
          variablesToExtract: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('string'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('number'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('boolean'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('array'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('enum'),
                  values: Type.Optional(Type.Array(Type.String())),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
              ]),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'Mistral' },
)

export type Mistral = Static<typeof MistralSchema>

export const ConvertTextToSpeechSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Convert text to speech'),
    text: Type.Optional(Type.String()),
    voiceId: Type.Optional(Type.String()),
    modelId: Type.Optional(Type.String()),
    saveUrlInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'ConvertTextToSpeech' },
)

export type ConvertTextToSpeech = Static<typeof ConvertTextToSpeechSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ElevenlabsSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('elevenlabs'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        ConvertTextToSpeechSchema,
      ]),
    ),
  },
  { ref: 'Elevenlabs' },
)

export type Elevenlabs = Static<typeof ElevenlabsSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const AnthropicSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('anthropic'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create Chat Message'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          systemMessage: Type.Optional(Type.String()),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          maxTokens: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(Type.Literal('Message content')),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Generate variables'),
          model: Type.Optional(Type.String()),
          prompt: Type.Optional(Type.String()),
          variablesToExtract: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('string'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('number'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('boolean'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('array'),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
                Type.Object({
                  type: Type.Literal('enum'),
                  values: Type.Optional(Type.Array(Type.String())),
                  variableId: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  isRequired: Type.Optional(Type.Boolean()),
                }),
              ]),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'Anthropic' },
)

export type Anthropic = Static<typeof AnthropicSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const TogetherAiSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('together-ai'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'TogetherAi' },
)

export type TogetherAi = Static<typeof TogetherAiSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OpenRouterSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('open-router'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'OpenRouter' },
)

export type OpenRouter = Static<typeof OpenRouterSchema>

export const SearchRecordsSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Search Records'),
    tableId: Type.Optional(Type.String()),
    viewId: Type.Optional(Type.String()),
    returnType: Type.Optional(
      Type.Union([
        Type.Literal('All'),
        Type.Literal('First'),
        Type.Literal('Last'),
        Type.Literal('Random'),
      ]),
    ),
    filter: Type.Optional(
      Type.Object({
        comparisons: Type.Array(
          Type.Object({
            input: Type.Optional(Type.String()),
            operator: Type.Optional(
              Type.Union([
                Type.Literal('Equal to'),
                Type.Literal('Not equal'),
                Type.Literal('Contains'),
                Type.Literal('Greater than'),
                Type.Literal('Less than'),
                Type.Literal('Is set'),
                Type.Literal('Is empty'),
                Type.Literal('Starts with'),
                Type.Literal('Ends with'),
              ]),
            ),
            value: Type.Optional(Type.String()),
          }),
        ),
        joiner: Type.Optional(Type.Union([Type.Literal('AND'), Type.Literal('OR')])),
      }),
    ),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          fieldName: Type.Optional(Type.String()),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SearchRecords' },
)

export type SearchRecords = Static<typeof SearchRecordsSchema>

export const CreateRecordSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Create Record'),
    tableId: Type.Optional(Type.String()),
    fields: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'CreateRecord' },
)

export type CreateRecord = Static<typeof CreateRecordSchema>

export const UpdateExistingRecordSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Update Existing Record'),
    tableId: Type.Optional(Type.String()),
    viewId: Type.Optional(Type.String()),
    filter: Type.Optional(
      Type.Object({
        comparisons: Type.Array(
          Type.Object({
            input: Type.Optional(Type.String()),
            operator: Type.Optional(
              Type.Union([
                Type.Literal('Equal to'),
                Type.Literal('Not equal'),
                Type.Literal('Contains'),
                Type.Literal('Greater than'),
                Type.Literal('Less than'),
                Type.Literal('Is set'),
                Type.Literal('Is empty'),
                Type.Literal('Starts with'),
                Type.Literal('Ends with'),
              ]),
            ),
            value: Type.Optional(Type.String()),
          }),
        ),
        joiner: Type.Optional(Type.Union([Type.Literal('AND'), Type.Literal('OR')])),
      }),
    ),
    updates: Type.Optional(
      Type.Array(
        Type.Object({
          fieldName: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'UpdateExistingRecord' },
)

export type UpdateExistingRecord = Static<typeof UpdateExistingRecordSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const NocodbSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('nocodb'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        SearchRecordsSchema,
        CreateRecordSchema,
        UpdateExistingRecordSchema,
      ]),
    ),
  },
  { ref: 'Nocodb' },
)

export type Nocodb = Static<typeof NocodbSchema>

export const AliasSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Alias'),
    userId: Type.Optional(Type.String()),
    previousId: Type.Optional(Type.String()),
  },
  { ref: 'Alias' },
)

export type Alias = Static<typeof AliasSchema>

export const IdentifyUserSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Identify User'),
    userId: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    traits: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'IdentifyUser' },
)

export type IdentifyUser = Static<typeof IdentifyUserSchema>

export const PageSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Page'),
    userId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    category: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'Page' },
)

export type Page = Static<typeof PageSchema>

export const TrackSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Track'),
    eventName: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'Track' },
)

export type Track = Static<typeof TrackSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SegmentSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('segment'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        AliasSchema,
        IdentifyUserSchema,
        PageSchema,
        TrackSchema,
      ]),
    ),
  },
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GroqSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('groq'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'Groq' },
)

export type Groq = Static<typeof GroqSchema>

export const OpenWebWidgetSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Open Web Widget'),
    userId: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    webWidgetKey: Type.Optional(Type.String()),
  },
  { ref: 'OpenWebWidget' },
)

export type OpenWebWidget = Static<typeof OpenWebWidgetSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ZendeskSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('zendesk'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        OpenWebWidgetSchema,
      ]),
    ),
  },
  { ref: 'Zendesk' },
)

export type Zendesk = Static<typeof ZendeskSchema>

export const CaptureSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Capture'),
    isAnonymous: Type.Optional(Type.Boolean()),
    distinctId: Type.Optional(Type.String()),
    event: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
    personProperties: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
    groups: Type.Optional(
      Type.Array(
        Type.Object({ type: Type.Optional(Type.String()), key: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'Capture' },
)

export type Capture = Static<typeof CaptureSchema>

export const IdentifyGroupSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Identify Group'),
    distinctId: Type.Optional(Type.String()),
    groupType: Type.Optional(Type.String()),
    groupKey: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Array(
        Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
      ),
    ),
  },
  { ref: 'IdentifyGroup' },
)

export type IdentifyGroup = Static<typeof IdentifyGroupSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PosthogSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('posthog'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        CaptureSchema,
        IdentifyGroupSchema,
      ]),
    ),
  },
  { ref: 'Posthog' },
)

export type Posthog = Static<typeof PosthogSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PerplexitySchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('perplexity'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'Perplexity' },
)

export type Perplexity = Static<typeof PerplexitySchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DeepseekSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('deepseek'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Create chat completion'),
          model: Type.Optional(Type.String()),
          messages: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ role: Type.Optional(Type.Any()) }),
                Type.Object({
                  role: Type.Literal('system'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({ role: Type.Literal('user'), content: Type.Optional(Type.String()) }),
                Type.Object({
                  role: Type.Literal('assistant'),
                  content: Type.Optional(Type.String()),
                }),
                Type.Object({
                  role: Type.Literal('Dialogue'),
                  dialogueVariableId: Type.Optional(Type.String()),
                  startsBy: Type.Optional(
                    Type.Union([Type.Literal('user'), Type.Literal('assistant')]),
                  ),
                }),
              ]),
            ),
          ),
          tools: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({ type: Type.Optional(Type.Any()) }),
                Type.Object({
                  type: Type.Literal('function'),
                  name: Type.Optional(Type.String()),
                  description: Type.Optional(Type.String()),
                  parameters: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Object({ type: Type.Optional(Type.Any()) }),
                        Type.Object({
                          type: Type.Literal('string'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('number'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('boolean'),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                        Type.Object({
                          type: Type.Literal('enum'),
                          values: Type.Optional(Type.Array(Type.String())),
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                          required: Type.Optional(Type.Boolean()),
                        }),
                      ]),
                    ),
                  ),
                  code: Type.Optional(Type.String()),
                }),
              ]),
            ),
          ),
          temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          responseMapping: Type.Optional(
            Type.Array(
              Type.Object({
                item: Type.Optional(
                  Type.Union([
                    Type.Literal('Message content'),
                    Type.Literal('Total tokens'),
                    Type.Literal('Prompt tokens'),
                    Type.Literal('Completion tokens'),
                  ]),
                ),
                variableId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
      ]),
    ),
  },
  { ref: 'Deepseek' },
)

export type Deepseek = Static<typeof DeepseekSchema>

export const EmployeeIdSchema = Type.Object(
  { type: Type.Literal('Employee ID'), employeeId: Type.Optional(Type.String()) },
  { ref: 'EmployeeId' },
)

export type EmployeeId = Static<typeof EmployeeIdSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GetUsersSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Get Users'),
    filter: Type.Optional(
      Type.Union([
        Type.Object({ type: Type.Optional(Type.Any()) }),
        Type.Object({ type: Type.Literal('User ID'), userId: Type.Optional(Type.String()) }),
        EmployeeIdSchema,
      ]),
    ),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(
            Type.Union([
              Type.Literal('Emails'),
              Type.Literal('Company Names'),
              Type.Literal('First Names'),
              Type.Literal('Second Names'),
              Type.Literal('Display Names'),
              Type.Literal('Initials'),
              Type.Literal('Job Titles'),
              Type.Literal('Profile Photo IDs'),
              Type.Literal('Timezones'),
              Type.Literal('Manager IDs'),
              Type.Literal('Department Names'),
              Type.Literal('Account Statuses'),
              Type.Literal('User IDs'),
              Type.Literal('Employee IDs'),
            ]),
          ),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'GetUsers' },
)

export type GetUsers = Static<typeof GetUsersSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const SendFeedEventSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Send Feed Event'),
    categoryId: Type.Optional(Type.String()),
    ribbonColor: Type.Optional(Type.String()),
    sections: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({ type: Type.Optional(Type.Any()) }),
          Type.Object({
            type: Type.Literal('Header'),
            title: Type.Optional(Type.String()),
            iconUrl: Type.Optional(Type.String()),
          }),
          Type.Object({ type: Type.Literal('Text'), value: Type.Optional(Type.String()) }),
          Type.Object({
            type: Type.Literal('Labelled Text'),
            label: Type.Optional(Type.String()),
            value: Type.Optional(Type.String()),
            iconUrl: Type.Optional(Type.String()),
          }),
          Type.Object({
            type: Type.Literal('Image'),
            imageUrl: Type.Optional(Type.String()),
            fitImage: Type.Optional(Type.Boolean()),
            width: Type.Optional(Type.Union([Type.String(), Type.Number()])),
            height: Type.Optional(Type.Union([Type.String(), Type.Number()])),
          }),
          Type.Object({
            type: Type.Literal('Image gallery'),
            imageUrls: Type.Optional(Type.Array(Type.String())),
          }),
          Type.Object({ type: Type.Literal('YouTube'), link: Type.Optional(Type.String()) }),
          Type.Object({
            type: Type.Literal('Link'),
            url: Type.Optional(Type.String()),
            title: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            imageUrl: Type.Optional(Type.String()),
            imagePlacement: Type.Optional(
              Type.Union([Type.Literal('left'), Type.Literal('right'), Type.Literal('top')]),
            ),
          }),
          Type.Object({
            type: Type.Literal('Buttons'),
            buttons: Type.Optional(
              Type.Array(
                Type.Object({
                  clientAction: Type.Union([
                    Type.Object({ type: Type.Optional(Type.Any()) }),
                    Type.Object({
                      type: Type.Literal('Open Link'),
                      url: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      type: Type.Literal('Open Webview'),
                      url: Type.Optional(Type.String()),
                    }),
                  ]),
                  label: Type.Optional(Type.String()),
                  iconUrl: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
          Type.Object({ type: Type.Literal('Attachment'), url: Type.Optional(Type.String()) }),
          Type.Object({
            type: Type.Literal('Event'),
            title: Type.Optional(Type.String()),
            description: Type.Optional(Type.String()),
            start: Type.Optional(Type.String()),
            end: Type.Optional(Type.String()),
            allDay: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            type: Type.Literal('Horizontal Bar Chart'),
            total: Type.Optional(Type.Union([Type.String(), Type.Number()])),
            data: Type.Optional(
              Type.Array(
                Type.Object({
                  name: Type.Optional(Type.String()),
                  value: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                  label: Type.Optional(Type.String()),
                }),
              ),
            ),
          }),
        ]),
      ),
    ),
    allowComments: Type.Optional(Type.Boolean()),
    allowReactions: Type.Optional(Type.Boolean()),
    userIds: Type.Optional(Type.Array(Type.String())),
    groupIds: Type.Optional(Type.Array(Type.String())),
    pushNotification: Type.Optional(
      Type.Object({ title: Type.Optional(Type.String()), text: Type.Optional(Type.String()) }),
    ),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Literal('Event ID')),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SendFeedEvent' },
)

export type SendFeedEvent = Static<typeof SendFeedEventSchema>

export const SendChatMessageSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Send Chat Message'),
    userIds: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    unfurlLinks: Type.Optional(Type.Boolean()),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(
            Type.Union([Type.Literal('Sent count'), Type.Literal('Failed user IDs')]),
          ),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SendChatMessage' },
)

export type SendChatMessage = Static<typeof SendChatMessageSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const BlinkSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('blink'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        GetUsersSchema,
        SendFeedEventSchema,
        SendChatMessageSchema,
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Literal('Redirect'),
          url: Type.Optional(Type.String()),
        }),
      ]),
    ),
  },
  { ref: 'Blink' },
)

export type Blink = Static<typeof BlinkSchema>

export const SendEmailSchema = Type.Object(
  {
    credentialsId: Type.Optional(Type.String()),
    action: Type.Literal('Send email'),
    to: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    attachments: Type.Optional(Type.String()),
    label: Type.Optional(Type.String()),
    from: Type.Optional(Type.String()),
    threadId: Type.Optional(Type.String()),
    replyTo: Type.Optional(Type.String()),
    responseMapping: Type.Optional(
      Type.Array(
        Type.Object({
          item: Type.Optional(Type.Literal('Thread ID')),
          variableId: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'SendEmail' },
)

export type SendEmail = Static<typeof SendEmailSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GmailSchema = Type.Object(
  {
    id: Type.String(),
    outgoingEdgeId: Type.Optional(Type.String()),
    type: Type.Literal('gmail'),
    options: Type.Optional(
      Type.Union([
        Type.Object({
          credentialsId: Type.Optional(Type.String()),
          action: Type.Optional(Type.Any()),
        }),
        SendEmailSchema,
      ]),
    ),
  },
  { ref: 'Gmail' },
)

export type Gmail = Static<typeof GmailSchema>

export const GoogleSchema = Type.Object(
  { type: Type.Literal('Google'), family: Type.Optional(Type.String()) },
  { ref: 'Google' },
)

export type Google = Static<typeof GoogleSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const V6Schema = Type.Object(
  {
    version: Type.Union([Type.Literal('6'), Type.Literal('6.1')]),
    id: Type.String(),
    name: Type.String(),
    events: Type.Tuple([
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        type: Type.Literal('start'),
      }),
    ]),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
            Type.Union([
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
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              GoogleSheetsSchema,
              MakeComSchema,
              PabblySchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
              }),
              ZapierSchema,
            ]),
            Type.Union([
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('openai'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create chat completion'),
                      model: Type.Optional(Type.String()),
                      messages: Type.Optional(
                        Type.Array(
                          Type.Union([Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()]),
                        ),
                      ),
                      tools: Type.Optional(Type.Array(Type.Union([Type.Any(), Type.Any()]))),
                      temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                      responseMapping: Type.Optional(
                        Type.Array(
                          Type.Object({
                            item: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                    }),
                    AskAssistantSchema,
                    AskModelSchema,
                    GenerateVariablesSchema,
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create speech'),
                      model: Type.Optional(Type.String()),
                      input: Type.Optional(Type.String()),
                      instructions: Type.Optional(Type.String()),
                      voice: Type.Optional(
                        Type.Union([
                          Type.Literal('alloy'),
                          Type.Literal('echo'),
                          Type.Literal('fable'),
                          Type.Literal('onyx'),
                          Type.Literal('nova'),
                          Type.Literal('shimmer'),
                        ]),
                      ),
                      saveUrlInVariableId: Type.Optional(Type.String()),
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
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    selectedThemeTemplateId: Type.Union([Type.String(), Type.Null()]),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    icon: Type.Union([Type.String(), Type.Null()]),
    folderId: Type.Union([Type.String(), Type.Null()]),
    publicId: Type.Union([Type.String(), Type.Null()]),
    customDomain: Type.Union([Type.String(), Type.Null()]),
    workspaceId: Type.String({ minLength: 1 }),
    resultsTablePreferences: Type.Union([
      Type.Object({
        columnsOrder: Type.Array(Type.String()),
        columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
          propertyNames: Type.String(),
        }),
        columnsWidth: Type.Record(Type.String(), Type.Number(), { propertyNames: Type.String() }),
      }),
      Type.Null(),
    ]),
    isArchived: Type.Boolean(),
    isClosed: Type.Boolean(),
    whatsAppCredentialsId: Type.Union([Type.String(), Type.Null()]),
    riskLevel: Type.Union([Type.Number(), Type.Null()]),
    spaceId: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V6' },
)

export type V6 = Static<typeof V6Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const V61Schema = Type.Object(
  {
    version: Type.Union([Type.Literal('6'), Type.Literal('6.1')]),
    id: Type.String(),
    name: Type.String(),
    events: Type.Tuple([
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        type: Type.Literal('start'),
      }),
    ]),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
            Type.Union([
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
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              GoogleSheetsSchema,
              MakeComSchema,
              PabblySchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
              }),
              ZapierSchema,
            ]),
            Type.Union([
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('openai'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create chat completion'),
                      model: Type.Optional(Type.String()),
                      messages: Type.Optional(
                        Type.Array(
                          Type.Union([Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()]),
                        ),
                      ),
                      tools: Type.Optional(Type.Array(Type.Union([Type.Any(), Type.Any()]))),
                      temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                      responseMapping: Type.Optional(
                        Type.Array(
                          Type.Object({
                            item: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                    }),
                    AskAssistantSchema,
                    AskModelSchema,
                    GenerateVariablesSchema,
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create speech'),
                      model: Type.Optional(Type.String()),
                      input: Type.Optional(Type.String()),
                      instructions: Type.Optional(Type.String()),
                      voice: Type.Optional(
                        Type.Union([
                          Type.Literal('alloy'),
                          Type.Literal('echo'),
                          Type.Literal('fable'),
                          Type.Literal('onyx'),
                          Type.Literal('nova'),
                          Type.Literal('shimmer'),
                        ]),
                      ),
                      saveUrlInVariableId: Type.Optional(Type.String()),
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
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    selectedThemeTemplateId: Type.Union([Type.String(), Type.Null()]),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    icon: Type.Union([Type.String(), Type.Null()]),
    folderId: Type.Union([Type.String(), Type.Null()]),
    publicId: Type.Union([Type.String(), Type.Null()]),
    customDomain: Type.Union([Type.String(), Type.Null()]),
    workspaceId: Type.String({ minLength: 1 }),
    resultsTablePreferences: Type.Union([
      Type.Object({
        columnsOrder: Type.Array(Type.String()),
        columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
          propertyNames: Type.String(),
        }),
        columnsWidth: Type.Record(Type.String(), Type.Number(), { propertyNames: Type.String() }),
      }),
      Type.Null(),
    ]),
    isArchived: Type.Boolean(),
    isClosed: Type.Boolean(),
    whatsAppCredentialsId: Type.Union([Type.String(), Type.Null()]),
    riskLevel: Type.Union([Type.Number(), Type.Null()]),
    spaceId: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V6.1' },
)

export type V61 = Static<typeof V61Schema>

export const YesterdaySchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([Type.Literal('Now'), Type.Literal('Yesterday'), Type.Literal('Tomorrow')]),
    timeZone: Type.Optional(Type.String()),
  },
  { ref: 'Yesterday' },
)

export type Yesterday = Static<typeof YesterdaySchema>

export const TomorrowSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([Type.Literal('Now'), Type.Literal('Yesterday'), Type.Literal('Tomorrow')]),
    timeZone: Type.Optional(Type.String()),
  },
  { ref: 'Tomorrow' },
)

export type Tomorrow = Static<typeof TomorrowSchema>

export const MomentOfTheDaySchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'MomentOfTheDay' },
)

export type MomentOfTheDay = Static<typeof MomentOfTheDaySchema>

export const EmptySchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'Empty' },
)

export type Empty = Static<typeof EmptySchema>

export const EnvironmentNameSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'EnvironmentName' },
)

export type EnvironmentName = Static<typeof EnvironmentNameSchema>

export const UserIdSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'UserId' },
)

export type UserId = Static<typeof UserIdSchema>

export const ResultIdSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'ResultId' },
)

export type ResultId = Static<typeof ResultIdSchema>

export const RandomIdSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'RandomId' },
)

export type RandomId = Static<typeof RandomIdSchema>

export const PhoneNumberSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'PhoneNumber' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const ContactNameSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'ContactName' },
)

export type ContactName = Static<typeof ContactNameSchema>

export const TranscriptSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'Transcript' },
)

export type Transcript = Static<typeof TranscriptSchema>

export const ReferralClickIdSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'ReferralClickId' },
)

export type ReferralClickId = Static<typeof ReferralClickIdSchema>

export const ReferralSourceIdSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'ReferralSourceId' },
)

export type ReferralSourceId = Static<typeof ReferralSourceIdSchema>

export const DeviceTypeSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([
      Type.Literal('Today'),
      Type.Literal('Moment of the day'),
      Type.Literal('Empty'),
      Type.Literal('Environment name'),
      Type.Literal('User ID'),
      Type.Literal('Result ID'),
      Type.Literal('Random ID'),
      Type.Literal('Phone number'),
      Type.Literal('Contact name'),
      Type.Literal('Transcript'),
      Type.Literal('Referral Click ID'),
      Type.Literal('Referral Source ID'),
      Type.Literal('Device type'),
    ]),
  },
  { ref: 'DeviceType' },
)

export type DeviceType = Static<typeof DeviceTypeSchema>

export const ShiftSchema = Type.Object(
  {
    variableId: Type.Optional(Type.String()),
    isExecutedOnClient: Type.Optional(Type.Boolean()),
    type: Type.Union([Type.Literal('Pop'), Type.Literal('Shift')]),
    saveItemInVariableId: Type.Optional(Type.String()),
  },
  { ref: 'Shift' },
)

export type Shift = Static<typeof ShiftSchema>

export const ContactSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const CompleteregistrationSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Completeregistration' },
)

export type Completeregistration = Static<typeof CompleteregistrationSchema>

export const ScheduleSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const SubmitapplicationSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Submitapplication' },
)

export type Submitapplication = Static<typeof SubmitapplicationSchema>

export const ViewcontentSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Viewcontent' },
)

export type Viewcontent = Static<typeof ViewcontentSchema>

export const AddpaymentinfoSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Addpaymentinfo' },
)

export type Addpaymentinfo = Static<typeof AddpaymentinfoSchema>

export const AddtocartSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Addtocart' },
)

export type Addtocart = Static<typeof AddtocartSchema>

export const AddtowishlistSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Addtowishlist' },
)

export type Addtowishlist = Static<typeof AddtowishlistSchema>

export const CustomizeproductSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Customizeproduct' },
)

export type Customizeproduct = Static<typeof CustomizeproductSchema>

export const DonateSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Donate' },
)

export type Donate = Static<typeof DonateSchema>

export const FindlocationSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Findlocation' },
)

export type Findlocation = Static<typeof FindlocationSchema>

export const InitiatecheckoutSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Initiatecheckout' },
)

export type Initiatecheckout = Static<typeof InitiatecheckoutSchema>

export const PurchaseSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Purchase' },
)

export type Purchase = Static<typeof PurchaseSchema>

export const SearchSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Search' },
)

export type Search = Static<typeof SearchSchema>

export const StarttrialSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Starttrial' },
)

export type Starttrial = Static<typeof StarttrialSchema>

export const SubscribeSchema = Type.Object(
  {
    pixelId: Type.Optional(Type.String()),
    isInitSkip: Type.Optional(Type.Boolean()),
    params: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String(),
          key: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
        }),
      ),
    ),
    eventType: Type.Union([
      Type.Literal('Lead'),
      Type.Literal('Contact'),
      Type.Literal('CompleteRegistration'),
      Type.Literal('Schedule'),
      Type.Literal('SubmitApplication'),
      Type.Literal('ViewContent'),
      Type.Literal('AddPaymentInfo'),
      Type.Literal('AddToCart'),
      Type.Literal('AddToWishlist'),
      Type.Literal('CustomizeProduct'),
      Type.Literal('Donate'),
      Type.Literal('FindLocation'),
      Type.Literal('InitiateCheckout'),
      Type.Literal('Purchase'),
      Type.Literal('Search'),
      Type.Literal('StartTrial'),
      Type.Literal('Subscribe'),
    ]),
  },
  { ref: 'Subscribe' },
)

export type Subscribe = Static<typeof SubscribeSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const V3Schema = Type.Object(
  {
    version: Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
    id: Type.String(),
    name: Type.String(),
    events: Type.Null(),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    dynamicVariableId: Type.Optional(Type.String()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('file input'),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isRequired: Type.Optional(Type.Boolean()),
                    isMultipleAllowed: Type.Optional(Type.Boolean()),
                    labels: Type.Optional(
                      Type.Object({
                        placeholder: Type.Optional(Type.String()),
                        button: Type.Optional(Type.String()),
                        clear: Type.Optional(Type.String()),
                        skip: Type.Optional(Type.String()),
                        success: Type.Optional(
                          Type.Object({
                            single: Type.Optional(Type.String()),
                            multiple: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    allowedFileTypes: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        types: Type.Optional(Type.Array(Type.String())),
                      }),
                    ),
                    capture: Type.Optional(
                      Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                    ),
                    sizeLimit: Type.Optional(Type.Number()),
                    visibility: Type.Optional(
                      Type.Union([
                        Type.Literal('Auto'),
                        Type.Literal('Public'),
                        Type.Literal('Private'),
                      ]),
                    ),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('picture choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    pictureSrc: Type.Optional(Type.String()),
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    dynamicItems: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        titlesVariableId: Type.Optional(Type.String()),
                        descriptionsVariableId: Type.Optional(Type.String()),
                        pictureSrcsVariableId: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              }),
            ]),
            Type.Union([
              CodeSchema,
              RedirectSchema,
              SetVariableSchema,
              TypebotLinkSchema,
              WaitSchema,
              JumpSchema,
              ReturnSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Condition'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Optional(Type.Array(Type.Any())),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(Type.Any()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('AB test'),
                items: Type.Tuple([
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('a'),
                  }),
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('b'),
                  }),
                ]),
                options: Type.Optional(
                  Type.Object({
                    aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                  }),
                ),
              }),
            ]),
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Google Sheets'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Get data from sheet'),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                      cellsToExtract: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      totalRowsToExtract: Type.Optional(
                        Type.Union([
                          Type.Literal('All'),
                          Type.Literal('First'),
                          Type.Literal('Last'),
                          Type.Literal('Random'),
                        ]),
                      ),
                    }),
                    InsertARowSchema,
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Update a row'),
                      cellsToUpsert: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            value: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                    }),
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Make.com'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Pabbly'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Zapier'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
            ]),
          ]),
        ),
      }),
    ),
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    selectedThemeTemplateId: Type.Union([Type.String(), Type.Null()]),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    icon: Type.Union([Type.String(), Type.Null()]),
    folderId: Type.Union([Type.String(), Type.Null()]),
    publicId: Type.Union([Type.String(), Type.Null()]),
    customDomain: Type.Union([Type.String(), Type.Null()]),
    workspaceId: Type.String({ minLength: 1 }),
    resultsTablePreferences: Type.Union([
      Type.Object({
        columnsOrder: Type.Array(Type.String()),
        columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
          propertyNames: Type.String(),
        }),
        columnsWidth: Type.Record(Type.String(), Type.Number(), { propertyNames: Type.String() }),
      }),
      Type.Null(),
    ]),
    isArchived: Type.Boolean(),
    isClosed: Type.Boolean(),
    whatsAppCredentialsId: Type.Union([Type.String(), Type.Null()]),
    riskLevel: Type.Union([Type.Number(), Type.Null()]),
    spaceId: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V3' },
)

export type V3 = Static<typeof V3Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const V4Schema = Type.Object(
  {
    version: Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
    id: Type.String(),
    name: Type.String(),
    events: Type.Null(),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    dynamicVariableId: Type.Optional(Type.String()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('file input'),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isRequired: Type.Optional(Type.Boolean()),
                    isMultipleAllowed: Type.Optional(Type.Boolean()),
                    labels: Type.Optional(
                      Type.Object({
                        placeholder: Type.Optional(Type.String()),
                        button: Type.Optional(Type.String()),
                        clear: Type.Optional(Type.String()),
                        skip: Type.Optional(Type.String()),
                        success: Type.Optional(
                          Type.Object({
                            single: Type.Optional(Type.String()),
                            multiple: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    allowedFileTypes: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        types: Type.Optional(Type.Array(Type.String())),
                      }),
                    ),
                    capture: Type.Optional(
                      Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                    ),
                    sizeLimit: Type.Optional(Type.Number()),
                    visibility: Type.Optional(
                      Type.Union([
                        Type.Literal('Auto'),
                        Type.Literal('Public'),
                        Type.Literal('Private'),
                      ]),
                    ),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('picture choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    pictureSrc: Type.Optional(Type.String()),
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    dynamicItems: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        titlesVariableId: Type.Optional(Type.String()),
                        descriptionsVariableId: Type.Optional(Type.String()),
                        pictureSrcsVariableId: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              }),
            ]),
            Type.Union([
              CodeSchema,
              RedirectSchema,
              SetVariableSchema,
              TypebotLinkSchema,
              WaitSchema,
              JumpSchema,
              ReturnSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Condition'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Optional(Type.Array(Type.Any())),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(Type.Any()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('AB test'),
                items: Type.Tuple([
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('a'),
                  }),
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('b'),
                  }),
                ]),
                options: Type.Optional(
                  Type.Object({
                    aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                  }),
                ),
              }),
            ]),
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Google Sheets'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Get data from sheet'),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                      cellsToExtract: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      totalRowsToExtract: Type.Optional(
                        Type.Union([
                          Type.Literal('All'),
                          Type.Literal('First'),
                          Type.Literal('Last'),
                          Type.Literal('Random'),
                        ]),
                      ),
                    }),
                    InsertARowSchema,
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Update a row'),
                      cellsToUpsert: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            value: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                    }),
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Make.com'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Pabbly'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Zapier'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
            ]),
          ]),
        ),
      }),
    ),
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    selectedThemeTemplateId: Type.Union([Type.String(), Type.Null()]),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    icon: Type.Union([Type.String(), Type.Null()]),
    folderId: Type.Union([Type.String(), Type.Null()]),
    publicId: Type.Union([Type.String(), Type.Null()]),
    customDomain: Type.Union([Type.String(), Type.Null()]),
    workspaceId: Type.String({ minLength: 1 }),
    resultsTablePreferences: Type.Union([
      Type.Object({
        columnsOrder: Type.Array(Type.String()),
        columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
          propertyNames: Type.String(),
        }),
        columnsWidth: Type.Record(Type.String(), Type.Number(), { propertyNames: Type.String() }),
      }),
      Type.Null(),
    ]),
    isArchived: Type.Boolean(),
    isClosed: Type.Boolean(),
    whatsAppCredentialsId: Type.Union([Type.String(), Type.Null()]),
    riskLevel: Type.Union([Type.Number(), Type.Null()]),
    spaceId: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V4' },
)

export type V4 = Static<typeof V4Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const V5Schema = Type.Object(
  {
    version: Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
    id: Type.String(),
    name: Type.String(),
    events: Type.Null(),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    dynamicVariableId: Type.Optional(Type.String()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('file input'),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isRequired: Type.Optional(Type.Boolean()),
                    isMultipleAllowed: Type.Optional(Type.Boolean()),
                    labels: Type.Optional(
                      Type.Object({
                        placeholder: Type.Optional(Type.String()),
                        button: Type.Optional(Type.String()),
                        clear: Type.Optional(Type.String()),
                        skip: Type.Optional(Type.String()),
                        success: Type.Optional(
                          Type.Object({
                            single: Type.Optional(Type.String()),
                            multiple: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    allowedFileTypes: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        types: Type.Optional(Type.Array(Type.String())),
                      }),
                    ),
                    capture: Type.Optional(
                      Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                    ),
                    sizeLimit: Type.Optional(Type.Number()),
                    visibility: Type.Optional(
                      Type.Union([
                        Type.Literal('Auto'),
                        Type.Literal('Public'),
                        Type.Literal('Private'),
                      ]),
                    ),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('picture choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    pictureSrc: Type.Optional(Type.String()),
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    dynamicItems: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        titlesVariableId: Type.Optional(Type.String()),
                        descriptionsVariableId: Type.Optional(Type.String()),
                        pictureSrcsVariableId: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              }),
            ]),
            Type.Union([
              CodeSchema,
              RedirectSchema,
              SetVariableSchema,
              TypebotLinkSchema,
              WaitSchema,
              JumpSchema,
              ReturnSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Condition'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Optional(Type.Array(Type.Any())),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(Type.Any()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('AB test'),
                items: Type.Tuple([
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('a'),
                  }),
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('b'),
                  }),
                ]),
                options: Type.Optional(
                  Type.Object({
                    aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                  }),
                ),
              }),
            ]),
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Google Sheets'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Get data from sheet'),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                      cellsToExtract: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      totalRowsToExtract: Type.Optional(
                        Type.Union([
                          Type.Literal('All'),
                          Type.Literal('First'),
                          Type.Literal('Last'),
                          Type.Literal('Random'),
                        ]),
                      ),
                    }),
                    InsertARowSchema,
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Update a row'),
                      cellsToUpsert: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            value: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                    }),
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Make.com'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Pabbly'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Zapier'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
            ]),
          ]),
        ),
      }),
    ),
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    selectedThemeTemplateId: Type.Union([Type.String(), Type.Null()]),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    icon: Type.Union([Type.String(), Type.Null()]),
    folderId: Type.Union([Type.String(), Type.Null()]),
    publicId: Type.Union([Type.String(), Type.Null()]),
    customDomain: Type.Union([Type.String(), Type.Null()]),
    workspaceId: Type.String({ minLength: 1 }),
    resultsTablePreferences: Type.Union([
      Type.Object({
        columnsOrder: Type.Array(Type.String()),
        columnsVisibility: Type.Record(Type.String(), Type.Boolean(), {
          propertyNames: Type.String(),
        }),
        columnsWidth: Type.Record(Type.String(), Type.Number(), { propertyNames: Type.String() }),
      }),
      Type.Null(),
    ]),
    isArchived: Type.Boolean(),
    isClosed: Type.Boolean(),
    whatsAppCredentialsId: Type.Union([Type.String(), Type.Null()]),
    riskLevel: Type.Union([Type.Number(), Type.Null()]),
    spaceId: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V5' },
)

export type V5 = Static<typeof V5Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PublicTypebotV5Schema = Type.Object(
  {
    id: Type.String(),
    version: Type.Union([Type.Literal('3'), Type.Literal('4'), Type.Literal('5')]),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    lastActivityAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    typebotId: Type.String(),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    dynamicVariableId: Type.Optional(Type.String()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    areInitialSearchButtonsVisible: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('file input'),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isRequired: Type.Optional(Type.Boolean()),
                    isMultipleAllowed: Type.Optional(Type.Boolean()),
                    labels: Type.Optional(
                      Type.Object({
                        placeholder: Type.Optional(Type.String()),
                        button: Type.Optional(Type.String()),
                        clear: Type.Optional(Type.String()),
                        skip: Type.Optional(Type.String()),
                        success: Type.Optional(
                          Type.Object({
                            single: Type.Optional(Type.String()),
                            multiple: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    allowedFileTypes: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        types: Type.Optional(Type.Array(Type.String())),
                      }),
                    ),
                    capture: Type.Optional(
                      Type.Union([Type.Literal('environment'), Type.Literal('user')]),
                    ),
                    sizeLimit: Type.Optional(Type.Number()),
                    visibility: Type.Optional(
                      Type.Union([
                        Type.Literal('Auto'),
                        Type.Literal('Public'),
                        Type.Literal('Private'),
                      ]),
                    ),
                  }),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('picture choice input'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    pictureSrc: Type.Optional(Type.String()),
                    title: Type.Optional(Type.String()),
                    description: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                    displayCondition: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        condition: Type.Optional(
                          Type.Object({
                            logicalOperator: Type.Optional(Type.Any()),
                            comparisons: Type.Optional(Type.Any()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(
                  Type.Object({
                    variableId: Type.Optional(Type.String()),
                    isMultipleChoice: Type.Optional(Type.Boolean()),
                    isSearchable: Type.Optional(Type.Boolean()),
                    buttonLabel: Type.Optional(Type.String()),
                    searchInputPlaceholder: Type.Optional(Type.String()),
                    dynamicItems: Type.Optional(
                      Type.Object({
                        isEnabled: Type.Optional(Type.Boolean()),
                        titlesVariableId: Type.Optional(Type.String()),
                        descriptionsVariableId: Type.Optional(Type.String()),
                        pictureSrcsVariableId: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
              }),
            ]),
            Type.Union([
              CodeSchema,
              RedirectSchema,
              SetVariableSchema,
              TypebotLinkSchema,
              WaitSchema,
              JumpSchema,
              ReturnSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Condition'),
                items: Type.Array(
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    content: Type.Optional(
                      Type.Object({
                        logicalOperator: Type.Optional(
                          Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                        ),
                        comparisons: Type.Optional(Type.Array(Type.Any())),
                      }),
                    ),
                  }),
                ),
                options: Type.Optional(Type.Any()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('AB test'),
                items: Type.Tuple([
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('a'),
                  }),
                  Type.Object({
                    id: Type.String(),
                    blockId: Type.Optional(Type.String()),
                    outgoingEdgeId: Type.Optional(Type.String()),
                    path: Type.Literal('b'),
                  }),
                ]),
                options: Type.Optional(
                  Type.Object({
                    aPercent: Type.Optional(Type.Number({ minimum: 0, maximum: 100 })),
                  }),
                ),
              }),
            ]),
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Google Sheets'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Get data from sheet'),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                      cellsToExtract: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      totalRowsToExtract: Type.Optional(
                        Type.Union([
                          Type.Literal('All'),
                          Type.Literal('First'),
                          Type.Literal('Last'),
                          Type.Literal('Random'),
                        ]),
                      ),
                    }),
                    InsertARowSchema,
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Literal('Update a row'),
                      cellsToUpsert: Type.Optional(
                        Type.Array(
                          Type.Object({
                            column: Type.Optional(Type.Any()),
                            value: Type.Optional(Type.Any()),
                            id: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                      referenceCell: Type.Optional(
                        Type.Object({
                          column: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          id: Type.String(),
                        }),
                      ),
                      filter: Type.Optional(
                        Type.Object({
                          comparisons: Type.Optional(Type.Array(Type.Any())),
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('OR'), Type.Literal('AND')]),
                          ),
                        }),
                      ),
                    }),
                    Type.Object({
                      credentialsId: Type.Optional(Type.String()),
                      sheetId: Type.Optional(Type.String()),
                      spreadsheetId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                  ]),
                ),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Make.com'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Pabbly'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Zapier'),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        id: Type.String(),
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
                webhookId: Type.Optional(Type.String()),
              }),
            ]),
          ]),
        ),
      }),
    ),
    events: Type.Null(),
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
  },
  { ref: 'PublicTypebotV5' },
)

export type PublicTypebotV5 = Static<typeof PublicTypebotV5Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PublicTypebotV6Schema = Type.Object(
  {
    id: Type.String(),
    version: Type.Union([Type.Literal('6'), Type.Literal('6.1')]),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    lastActivityAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    typebotId: Type.String(),
    groups: Type.Array(
      Type.Object({
        id: Type.String(),
        title: Type.String(),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        blocks: Type.Array(
          Type.Union([
            StartSchema,
            Type.Union([TextSchema, ImageSchema, VideoSchema, EmbedSchema, AudioSchema]),
            Type.Union([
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
            Type.Union([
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
            Type.Union([
              ChatwootSchema,
              GoogleAnalyticsSchema,
              OpenaiSchema,
              EmailSchema,
              PixelSchema,
              GoogleSheetsSchema,
              MakeComSchema,
              PabblySchema,
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('Webhook', {
                  description: 'Legacy name for HTTP Request block',
                }),
                options: Type.Optional(
                  Type.Object({
                    variablesForTest: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    responseVariableMapping: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String(),
                          variableId: Type.Optional(Type.String()),
                          bodyPath: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    isCustomBody: Type.Optional(Type.Boolean()),
                    isExecutedOnClient: Type.Optional(Type.Boolean()),
                    webhook: Type.Optional(
                      Type.Object({
                        queryParams: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        headers: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Any()),
                              key: Type.Optional(Type.Any()),
                              value: Type.Optional(Type.Any()),
                            }),
                          ),
                        ),
                        method: Type.Optional(
                          Type.Union([
                            Type.Literal('POST'),
                            Type.Literal('GET'),
                            Type.Literal('PUT'),
                            Type.Literal('DELETE'),
                            Type.Literal('PATCH'),
                            Type.Literal('HEAD'),
                            Type.Literal('CONNECT'),
                            Type.Literal('OPTIONS'),
                            Type.Literal('TRACE'),
                          ]),
                        ),
                        url: Type.Optional(Type.String()),
                        body: Type.Optional(Type.String()),
                      }),
                    ),
                    timeout: Type.Optional(Type.Number({ minimum: 1, maximum: 120 })),
                    proxyCredentialsId: Type.Optional(Type.String()),
                  }),
                ),
              }),
              ZapierSchema,
            ]),
            Type.Union([
              Type.Object({
                id: Type.String(),
                outgoingEdgeId: Type.Optional(Type.String()),
                type: Type.Literal('openai'),
                options: Type.Optional(
                  Type.Union([
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Optional(Type.Any()),
                    }),
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create chat completion'),
                      model: Type.Optional(Type.String()),
                      messages: Type.Optional(
                        Type.Array(
                          Type.Union([Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()]),
                        ),
                      ),
                      tools: Type.Optional(Type.Array(Type.Union([Type.Any(), Type.Any()]))),
                      temperature: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                      responseMapping: Type.Optional(
                        Type.Array(
                          Type.Object({
                            item: Type.Optional(Type.Any()),
                            variableId: Type.Optional(Type.Any()),
                          }),
                        ),
                      ),
                    }),
                    AskAssistantSchema,
                    AskModelSchema,
                    GenerateVariablesSchema,
                    Type.Object({
                      baseUrl: Type.Optional(Type.String()),
                      apiVersion: Type.Optional(Type.String()),
                      credentialsId: Type.Optional(Type.String()),
                      action: Type.Literal('Create speech'),
                      model: Type.Optional(Type.String()),
                      input: Type.Optional(Type.String()),
                      instructions: Type.Optional(Type.String()),
                      voice: Type.Optional(
                        Type.Union([
                          Type.Literal('alloy'),
                          Type.Literal('echo'),
                          Type.Literal('fable'),
                          Type.Literal('onyx'),
                          Type.Literal('nova'),
                          Type.Literal('shimmer'),
                        ]),
                      ),
                      saveUrlInVariableId: Type.Optional(Type.String()),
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
    events: Type.Tuple([
      Type.Object({
        id: Type.String(),
        outgoingEdgeId: Type.Optional(Type.String()),
        graphCoordinates: Type.Object({ x: Type.Number(), y: Type.Number() }),
        type: Type.Literal('start'),
      }),
    ]),
    edges: Type.Array(
      Type.Object({
        id: Type.String(),
        from: Type.Union([
          Type.Object({
            blockId: Type.String(),
            itemId: Type.Optional(Type.String()),
            pathId: Type.Optional(Type.String()),
          }),
          Type.Object({ eventId: Type.String() }),
        ]),
        to: Type.Object({ groupId: Type.String(), blockId: Type.Optional(Type.String()) }),
      }),
    ),
    variables: Type.Array(
      Type.Object({
        id: Type.String(),
        name: Type.String(),
        isSessionVariable: Type.Optional(Type.Boolean()),
        value: Type.Optional(
          Type.Union([
            Type.Union([Type.String(), Type.Array(Type.Union([Type.String(), Type.Null()]))]),
            Type.Null(),
          ]),
        ),
      }),
    ),
    theme: Type.Object({
      general: Type.Optional(
        Type.Object({
          font: Type.Optional(
            Type.Union([
              Type.String(),
              Type.Union([
                GoogleSchema,
                Type.Object({
                  type: Type.Literal('Custom'),
                  family: Type.Optional(Type.String()),
                  css: Type.Optional(Type.String()),
                  url: Type.Optional(Type.String({ description: 'Deprecated, use `css` instead' })),
                }),
              ]),
            ]),
          ),
          background: Type.Optional(
            Type.Object({
              type: Type.Optional(
                Type.Union([Type.Literal('Color'), Type.Literal('Image'), Type.Literal('None')]),
              ),
              content: Type.Optional(Type.String()),
            }),
          ),
          progressBar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              color: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              placement: Type.Optional(Type.Union([Type.Literal('Top'), Type.Literal('Bottom')])),
              thickness: Type.Optional(Type.Number()),
              position: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('absolute')]),
              ),
            }),
          ),
        }),
      ),
      chat: Type.Optional(
        Type.Object({
          container: Type.Optional(
            Type.Object({
              maxWidth: Type.Optional(Type.String()),
              maxHeight: Type.Optional(Type.String()),
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          hostAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          guestAvatar: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              url: Type.Optional(Type.String()),
            }),
          ),
          hostBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          guestBubbles: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          buttons: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
            }),
          ),
          inputs: Type.Optional(
            Type.Object({
              backgroundColor: Type.Optional(Type.String()),
              color: Type.Optional(Type.String()),
              blur: Type.Optional(Type.Number()),
              opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
              shadow: Type.Optional(
                Type.Union([
                  Type.Literal('none'),
                  Type.Literal('sm'),
                  Type.Literal('md'),
                  Type.Literal('lg'),
                  Type.Literal('xl'),
                  Type.Literal('2xl'),
                ]),
              ),
              border: Type.Optional(
                Type.Object({
                  thickness: Type.Optional(Type.Number()),
                  color: Type.Optional(Type.String()),
                  roundeness: Type.Optional(
                    Type.Union([
                      Type.Literal('none'),
                      Type.Literal('medium'),
                      Type.Literal('large'),
                      Type.Literal('custom'),
                    ]),
                  ),
                  customRoundeness: Type.Optional(Type.Number()),
                  opacity: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                }),
              ),
              placeholderColor: Type.Optional(Type.String()),
            }),
          ),
          roundness: Type.Optional(
            Type.Union([Type.Literal('none'), Type.Literal('medium'), Type.Literal('large')], {
              description: 'Deprecated, use `container.border.roundeness` instead',
            }),
          ),
          buttonsInput: Type.Optional(
            Type.Object({
              layout: Type.Optional(Type.Union([Type.Literal('wrap'), Type.Literal('vertical')])),
            }),
          ),
        }),
      ),
      customCss: Type.Optional(Type.String()),
    }),
    settings: Type.Object({
      general: Type.Optional(
        Type.Object({
          isBrandingEnabled: Type.Optional(Type.Boolean()),
          isTypingEmulationEnabled: Type.Optional(Type.Boolean()),
          isInputPrefillEnabled: Type.Optional(Type.Boolean()),
          isHideQueryParamsEnabled: Type.Optional(Type.Boolean()),
          isNewResultOnRefreshEnabled: Type.Optional(Type.Boolean()),
          rememberUser: Type.Optional(
            Type.Object({
              isEnabled: Type.Optional(Type.Boolean()),
              storage: Type.Optional(Type.Union([Type.Literal('session'), Type.Literal('local')])),
            }),
          ),
          systemMessages: Type.Optional(
            Type.Object({
              invalidMessage: Type.Optional(Type.String()),
              botClosed: Type.Optional(Type.String()),
              networkErrorTitle: Type.Optional(Type.String()),
              networkErrorMessage: Type.Optional(Type.String()),
              popupBlockedTitle: Type.Optional(Type.String()),
              popupBlockedDescription: Type.Optional(Type.String()),
              popupBlockedButtonLabel: Type.Optional(Type.String()),
              fileUploadError: Type.Optional(Type.String()),
              fileUploadSizeError: Type.Optional(Type.String()),
              whatsAppPictureChoiceSelectLabel: Type.Optional(Type.String()),
            }),
          ),
        }),
      ),
      typingEmulation: Type.Optional(
        Type.Object({
          enabled: Type.Optional(Type.Boolean()),
          speed: Type.Optional(Type.Number()),
          maxDelay: Type.Optional(Type.Number()),
          delayBetweenBubbles: Type.Optional(Type.Number({ minimum: 0, maximum: 5 })),
          isDisabledOnFirstMessage: Type.Optional(Type.Boolean()),
        }),
      ),
      metadata: Type.Optional(
        Type.Object({
          title: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          imageUrl: Type.Optional(Type.String()),
          favIconUrl: Type.Optional(Type.String()),
          customHeadCode: Type.Optional(Type.String()),
          googleTagManagerId: Type.Optional(Type.String()),
          allowIndexing: Type.Optional(Type.Boolean()),
        }),
      ),
      whatsApp: Type.Optional(
        Type.Object({
          isEnabled: Type.Optional(Type.Boolean()),
          startCondition: Type.Optional(
            Type.Object({
              logicalOperator: Type.Optional(Type.Union([Type.Literal('OR'), Type.Literal('AND')])),
              comparisons: Type.Array(
                Type.Object({
                  id: Type.String(),
                  comparisonOperator: Type.Optional(
                    Type.Union([
                      Type.Literal('Equal to'),
                      Type.Literal('Not equal'),
                      Type.Literal('Contains'),
                      Type.Literal('Does not contain'),
                      Type.Literal('Greater than'),
                      Type.Literal('Greater or equal to'),
                      Type.Literal('Less than'),
                      Type.Literal('Less or equal to'),
                      Type.Literal('Is set'),
                      Type.Literal('Is empty'),
                      Type.Literal('Starts with'),
                      Type.Literal('Ends with'),
                      Type.Literal('Matches regex'),
                      Type.Literal('Does not match regex'),
                    ]),
                  ),
                  value: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
          sessionExpiryTimeout: Type.Optional(
            Type.Number({
              minimum: 0.01,
              maximum: 48,
              description: 'Expiration delay in hours after latest interaction',
            }),
          ),
          errorAndMarketingStatusWebhookForwardUrl: Type.Optional(Type.String({ format: 'uri' })),
          isWebhookForwardingEnabled: Type.Optional(Type.Boolean()),
          webhookForwardingEventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('all'),
                Type.Literal('errorStatuses'),
                Type.Literal('marketingStatuses'),
              ]),
            ),
          ),
        }),
      ),
      publicShare: Type.Optional(Type.Object({ isEnabled: Type.Optional(Type.Boolean()) })),
      security: Type.Optional(
        Type.Object({ allowedOrigins: Type.Optional(Type.Array(Type.String())) }),
      ),
    }),
  },
  { ref: 'PublicTypebotV6' },
)

export type PublicTypebotV6 = Static<typeof PublicTypebotV6Schema>

export const AuthorizationSecurityScheme = { type: 'http', scheme: 'bearer' }
