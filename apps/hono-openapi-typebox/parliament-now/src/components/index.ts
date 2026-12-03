import { Type, type Static } from 'typebox'

export const AnnunciatorMessageTypeSchema = Type.Union(
  [Type.Literal('CommonsMain'), Type.Literal('LordsMain')],
  { ref: 'AnnunciatorMessageType' },
)

export type AnnunciatorMessageType = Static<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = Type.Union(
  [
    Type.Literal('DividerSolid'),
    Type.Literal('EmptyLine'),
    Type.Literal('Member'),
    Type.Literal('Footer'),
    Type.Literal('AnsweringBody'),
    Type.Literal('WestminsterHallInfo'),
    Type.Literal('GrandCommitteeInfo'),
    Type.Literal('DividerDotted'),
    Type.Literal('DividerDashed'),
    Type.Literal('Division'),
    Type.Literal('Text150'),
    Type.Literal('Text140'),
    Type.Literal('Text130'),
    Type.Literal('Text120'),
    Type.Literal('Text110'),
    Type.Literal('Text100'),
    Type.Literal('Text90'),
    Type.Literal('Text80'),
    Type.Literal('Text70'),
  ],
  { ref: 'ContentStyle' },
)

export type ContentStyle = Static<typeof ContentStyleSchema>

export const ContentTypeSchema = Type.Union(
  [
    Type.Literal('Generic'),
    Type.Literal('Member'),
    Type.Literal('OralQuestionTime'),
    Type.Literal('AnsweringBody'),
    Type.Literal('Bill'),
  ],
  { ref: 'ContentType' },
)

export type ContentType = Static<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = Type.Union(
  [Type.Literal('Left'), Type.Literal('Right'), Type.Literal('Centre')],
  { ref: 'HorizontalAlignment' },
)

export type HorizontalAlignment = Static<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = Type.Object(
  { membershipFrom: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'HouseMembershipViewModel', additionalProperties: false },
)

export type HouseMembershipViewModel = Static<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = Type.Object(
  {
    backgroundColour: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PartyViewModel', additionalProperties: false },
)

export type PartyViewModel = Static<typeof PartyViewModelSchema>

export const MemberViewModelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    latestHouseMembership: Type.Optional(HouseMembershipViewModelSchema),
    latestParty: Type.Optional(PartyViewModelSchema),
    nameAddressAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameDisplayAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameFullTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameListAs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    thumbnailUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MemberViewModel', additionalProperties: false },
)

export type MemberViewModel = Static<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = Type.Union(
  [Type.Literal('Top'), Type.Literal('Middle'), Type.Literal('Bottom')],
  { ref: 'VerticalAlignment' },
)

export type VerticalAlignment = Static<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = Type.Object(
  {
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentAdditionalJson: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contentType: Type.Optional(ContentTypeSchema),
    contentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayOrder: Type.Optional(Type.Integer()),
    forceCapitalisation: Type.Optional(Type.Boolean()),
    horizontalAlignment: Type.Optional(HorizontalAlignmentSchema),
    member: Type.Optional(MemberViewModelSchema),
    style: Type.Optional(ContentStyleSchema),
    verticalAlignment: Type.Optional(VerticalAlignmentSchema),
  },
  { ref: 'LineViewModel', additionalProperties: false },
)

export type LineViewModel = Static<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = Type.Union(
  [
    Type.Literal('Standard'),
    Type.Literal('SecondaryChamber'),
    Type.Literal('Alert'),
    Type.Literal('SecurityNormal'),
    Type.Literal('SecurityHigh'),
  ],
  { ref: 'ScrollingMessageAlertType' },
)

export type ScrollingMessageAlertType = Static<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = Type.Object(
  {
    alertType: Type.Optional(ScrollingMessageAlertTypeSchema),
    content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    displayFrom: Type.Optional(Type.String({ format: 'date-time' })),
    displayTo: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    verticalAlignment: Type.Optional(VerticalAlignmentSchema),
  },
  { ref: 'ScrollingMessageViewModel', additionalProperties: false },
)

export type ScrollingMessageViewModel = Static<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = Type.Union(
  [
    Type.Literal('NewSlide'),
    Type.Literal('DivisionBell'),
    Type.Literal('Alert'),
    Type.Literal('GenericBeep'),
  ],
  { ref: 'Sounds' },
)

export type Sounds = Static<typeof SoundsSchema>

export const SlideTypeSchema = Type.Union(
  [
    Type.Literal('Debate'),
    Type.Literal('Division'),
    Type.Literal('OralQuestionTime'),
    Type.Literal('UrgentQuestion'),
    Type.Literal('Statement'),
    Type.Literal('Prayers'),
    Type.Literal('HouseRisen'),
    Type.Literal('Generic'),
    Type.Literal('NotSitting'),
    Type.Literal('PrimeMinistersQuestions'),
    Type.Literal('PointsOfOrder'),
    Type.Literal('BlankSlide'),
  ],
  { ref: 'SlideType' },
)

export type SlideType = Static<typeof SlideTypeSchema>

export const SlideViewModelSchema = Type.Object(
  {
    carouselDisplaySeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    carouselOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    id: Type.Optional(Type.Integer()),
    lines: Type.Optional(Type.Union([Type.Array(LineViewModelSchema), Type.Null()])),
    slideTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    soundToPlay: Type.Optional(SoundsSchema),
    speakerTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    type: Type.Optional(SlideTypeSchema),
  },
  { ref: 'SlideViewModel', additionalProperties: false },
)

export type SlideViewModel = Static<typeof SlideViewModelSchema>

export const MessageViewModelSchema = Type.Object(
  {
    annunciatorDisabled: Type.Optional(Type.Boolean()),
    annunciatorType: Type.Optional(AnnunciatorMessageTypeSchema),
    id: Type.Optional(Type.Integer()),
    isSecurityOverride: Type.Optional(Type.Boolean()),
    publishTime: Type.Optional(Type.String({ format: 'date-time' })),
    scrollingMessages: Type.Optional(
      Type.Union([Type.Array(ScrollingMessageViewModelSchema), Type.Null()]),
    ),
    showCommonsBell: Type.Optional(Type.Boolean()),
    showLordsBell: Type.Optional(Type.Boolean()),
    slides: Type.Optional(Type.Union([Type.Array(SlideViewModelSchema), Type.Null()])),
  },
  { ref: 'MessageViewModel', additionalProperties: false },
)

export type MessageViewModel = Static<typeof MessageViewModelSchema>
