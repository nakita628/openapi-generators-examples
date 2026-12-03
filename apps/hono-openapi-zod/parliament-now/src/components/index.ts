import * as z from 'zod'

export const AnnunciatorMessageTypeSchema = z
  .enum(['CommonsMain', 'LordsMain'])
  .meta({ ref: 'AnnunciatorMessageType' })

export type AnnunciatorMessageType = z.infer<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ContentStyle' })

export type ContentStyle = z.infer<typeof ContentStyleSchema>

export const ContentTypeSchema = z
  .enum(['Generic', 'Member', 'OralQuestionTime', 'AnsweringBody', 'Bill'])
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = z
  .enum(['Left', 'Right', 'Centre'])
  .meta({ ref: 'HorizontalAlignment' })

export type HorizontalAlignment = z.infer<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = z
  .strictObject({ membershipFrom: z.string().nullable().exactOptional() })
  .meta({ ref: 'HouseMembershipViewModel' })

export type HouseMembershipViewModel = z.infer<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = z
  .strictObject({
    backgroundColour: z.string().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    name: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'PartyViewModel' })

export type PartyViewModel = z.infer<typeof PartyViewModelSchema>

export const MemberViewModelSchema = z
  .strictObject({
    id: z.int32().exactOptional(),
    latestHouseMembership: HouseMembershipViewModelSchema.exactOptional(),
    latestParty: PartyViewModelSchema.exactOptional(),
    nameAddressAs: z.string().nullable().exactOptional(),
    nameDisplayAs: z.string().nullable().exactOptional(),
    nameFullTitle: z.string().nullable().exactOptional(),
    nameListAs: z.string().nullable().exactOptional(),
    thumbnailUrl: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'MemberViewModel' })

export type MemberViewModel = z.infer<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = z
  .enum(['Top', 'Middle', 'Bottom'])
  .meta({ ref: 'VerticalAlignment' })

export type VerticalAlignment = z.infer<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = z
  .strictObject({
    content: z.string().nullable().exactOptional(),
    contentAdditionalJson: z.string().nullable().exactOptional(),
    contentType: ContentTypeSchema.exactOptional(),
    contentUrl: z.string().nullable().exactOptional(),
    displayOrder: z.int32().exactOptional(),
    forceCapitalisation: z.boolean().exactOptional(),
    horizontalAlignment: HorizontalAlignmentSchema.exactOptional(),
    member: MemberViewModelSchema.exactOptional(),
    style: ContentStyleSchema.exactOptional(),
    verticalAlignment: VerticalAlignmentSchema.exactOptional(),
  })
  .meta({ ref: 'LineViewModel' })

export type LineViewModel = z.infer<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = z
  .enum(['Standard', 'SecondaryChamber', 'Alert', 'SecurityNormal', 'SecurityHigh'])
  .meta({ ref: 'ScrollingMessageAlertType' })

export type ScrollingMessageAlertType = z.infer<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = z
  .strictObject({
    alertType: ScrollingMessageAlertTypeSchema.exactOptional(),
    content: z.string().nullable().exactOptional(),
    displayFrom: z.iso.datetime({ offset: true }).exactOptional(),
    displayTo: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    id: z.int32().exactOptional(),
    verticalAlignment: VerticalAlignmentSchema.exactOptional(),
  })
  .meta({ ref: 'ScrollingMessageViewModel' })

export type ScrollingMessageViewModel = z.infer<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = z
  .enum(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep'])
  .meta({ ref: 'Sounds' })

export type Sounds = z.infer<typeof SoundsSchema>

export const SlideTypeSchema = z
  .enum([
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
  ])
  .meta({ ref: 'SlideType' })

export type SlideType = z.infer<typeof SlideTypeSchema>

export const SlideViewModelSchema = z
  .strictObject({
    carouselDisplaySeconds: z.int32().nullable().exactOptional(),
    carouselOrder: z.int32().nullable().exactOptional(),
    id: z.int32().exactOptional(),
    lines: z.array(LineViewModelSchema).nullable().exactOptional(),
    slideTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    soundToPlay: SoundsSchema.exactOptional(),
    speakerTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    type: SlideTypeSchema.exactOptional(),
  })
  .meta({ ref: 'SlideViewModel' })

export type SlideViewModel = z.infer<typeof SlideViewModelSchema>

export const MessageViewModelSchema = z
  .strictObject({
    annunciatorDisabled: z.boolean().exactOptional(),
    annunciatorType: AnnunciatorMessageTypeSchema.exactOptional(),
    id: z.int32().exactOptional(),
    isSecurityOverride: z.boolean().exactOptional(),
    publishTime: z.iso.datetime({ offset: true }).exactOptional(),
    scrollingMessages: z.array(ScrollingMessageViewModelSchema).nullable().exactOptional(),
    showCommonsBell: z.boolean().exactOptional(),
    showLordsBell: z.boolean().exactOptional(),
    slides: z.array(SlideViewModelSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'MessageViewModel' })

export type MessageViewModel = z.infer<typeof MessageViewModelSchema>
