import { t } from 'elysia'

export const AnnunciatorMessageTypeSchema = t.UnionEnum(['CommonsMain', 'LordsMain'], {
  default: undefined,
})

export const ContentStyleSchema = t.UnionEnum(
  [
    'DividerSolid',
    'EmptyLine',
    'Member',
    'Footer',
    'AnsweringBody',
    'WestminsterHallInfo',
    'GrandCommitteeInfo',
    'DividerDotted',
    'DividerDashed',
    'Division',
    'Text150',
    'Text140',
    'Text130',
    'Text120',
    'Text110',
    'Text100',
    'Text90',
    'Text80',
    'Text70',
  ],
  { default: undefined },
)

export const ContentTypeSchema = t.UnionEnum(
  ['Generic', 'Member', 'OralQuestionTime', 'AnsweringBody', 'Bill'],
  { default: undefined },
)

export const HorizontalAlignmentSchema = t.UnionEnum(['Left', 'Right', 'Centre'], {
  default: undefined,
})

export const HouseMembershipViewModelSchema = t.Object(
  { membershipFrom: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const PartyViewModelSchema = t.Object(
  {
    backgroundColour: t.Optional(t.Union([t.String(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberViewModelSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    latestHouseMembership: t.Optional(HouseMembershipViewModelSchema),
    latestParty: t.Optional(PartyViewModelSchema),
    nameAddressAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameDisplayAs: t.Optional(t.Union([t.String(), t.Null()])),
    nameFullTitle: t.Optional(t.Union([t.String(), t.Null()])),
    nameListAs: t.Optional(t.Union([t.String(), t.Null()])),
    thumbnailUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const VerticalAlignmentSchema = t.UnionEnum(['Top', 'Middle', 'Bottom'], {
  default: undefined,
})

export const LineViewModelSchema = t.Object(
  {
    content: t.Optional(t.Union([t.String(), t.Null()])),
    contentAdditionalJson: t.Optional(t.Union([t.String(), t.Null()])),
    contentType: t.Optional(ContentTypeSchema),
    contentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    displayOrder: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceCapitalisation: t.Optional(t.Boolean()),
    horizontalAlignment: t.Optional(HorizontalAlignmentSchema),
    member: t.Optional(MemberViewModelSchema),
    style: t.Optional(ContentStyleSchema),
    verticalAlignment: t.Optional(VerticalAlignmentSchema),
  },
  { additionalProperties: false },
)

export const ScrollingMessageAlertTypeSchema = t.UnionEnum(
  ['Standard', 'SecondaryChamber', 'Alert', 'SecurityNormal', 'SecurityHigh'],
  { default: undefined },
)

export const ScrollingMessageViewModelSchema = t.Object(
  {
    alertType: t.Optional(ScrollingMessageAlertTypeSchema),
    content: t.Optional(t.Union([t.String(), t.Null()])),
    displayFrom: t.Optional(t.Date()),
    displayTo: t.Optional(t.Union([t.Date(), t.Null()])),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    verticalAlignment: t.Optional(VerticalAlignmentSchema),
  },
  { additionalProperties: false },
)

export const SoundsSchema = t.UnionEnum(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep'], {
  default: undefined,
})

export const SlideTypeSchema = t.UnionEnum(
  [
    'Debate',
    'Division',
    'OralQuestionTime',
    'UrgentQuestion',
    'Statement',
    'Prayers',
    'HouseRisen',
    'Generic',
    'NotSitting',
    'PrimeMinistersQuestions',
    'PointsOfOrder',
    'BlankSlide',
  ],
  { default: undefined },
)

export const SlideViewModelSchema = t.Object(
  {
    carouselDisplaySeconds: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    carouselOrder: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lines: t.Optional(t.Union([t.Array(LineViewModelSchema), t.Null()])),
    slideTime: t.Optional(t.Union([t.Date(), t.Null()])),
    soundToPlay: t.Optional(SoundsSchema),
    speakerTime: t.Optional(t.Union([t.Date(), t.Null()])),
    type: t.Optional(SlideTypeSchema),
  },
  { additionalProperties: false },
)

export const MessageViewModelSchema = t.Object(
  {
    annunciatorDisabled: t.Optional(t.Boolean()),
    annunciatorType: t.Optional(AnnunciatorMessageTypeSchema),
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isSecurityOverride: t.Optional(t.Boolean()),
    publishTime: t.Optional(t.Date()),
    scrollingMessages: t.Optional(t.Union([t.Array(ScrollingMessageViewModelSchema), t.Null()])),
    showCommonsBell: t.Optional(t.Boolean()),
    showLordsBell: t.Optional(t.Boolean()),
    slides: t.Optional(t.Union([t.Array(SlideViewModelSchema), t.Null()])),
  },
  { additionalProperties: false },
)
