import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnnunciatorMessageTypeSchema = type("'CommonsMain' | 'LordsMain'")

export type AnnunciatorMessageType = typeof AnnunciatorMessageTypeSchema.infer

export const ContentStyleSchema = type.enumerated(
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
)

export type ContentStyle = typeof ContentStyleSchema.infer

export const ContentTypeSchema = type(
  "'Generic' | 'Member' | 'OralQuestionTime' | 'AnsweringBody' | 'Bill'",
)

export type ContentType = typeof ContentTypeSchema.infer

export const HorizontalAlignmentSchema = type("'Left' | 'Right' | 'Centre'")

export type HorizontalAlignment = typeof HorizontalAlignmentSchema.infer

export const HouseMembershipViewModelSchema = type({
  'membershipFrom?': 'string | null',
  '+': 'reject',
})

export type HouseMembershipViewModel = typeof HouseMembershipViewModelSchema.infer

export const PartyViewModelSchema = type({
  'backgroundColour?': 'string | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type PartyViewModel = typeof PartyViewModelSchema.infer

export const MemberViewModelSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'latestHouseMembership?': HouseMembershipViewModelSchema,
  'latestParty?': PartyViewModelSchema,
  'nameAddressAs?': 'string | null',
  'nameDisplayAs?': 'string | null',
  'nameFullTitle?': 'string | null',
  'nameListAs?': 'string | null',
  'thumbnailUrl?': 'string | null',
  '+': 'reject',
})

export type MemberViewModel = typeof MemberViewModelSchema.infer

export const VerticalAlignmentSchema = type("'Top' | 'Middle' | 'Bottom'")

export type VerticalAlignment = typeof VerticalAlignmentSchema.infer

export const LineViewModelSchema = type({
  'content?': 'string | null',
  'contentAdditionalJson?': 'string | null',
  'contentType?': ContentTypeSchema,
  'contentUrl?': 'string | null',
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'forceCapitalisation?': 'boolean',
  'horizontalAlignment?': HorizontalAlignmentSchema,
  'member?': MemberViewModelSchema,
  'style?': ContentStyleSchema,
  'verticalAlignment?': VerticalAlignmentSchema,
  '+': 'reject',
})

export type LineViewModel = typeof LineViewModelSchema.infer

export const ScrollingMessageAlertTypeSchema = type(
  "'Standard' | 'SecondaryChamber' | 'Alert' | 'SecurityNormal' | 'SecurityHigh'",
)

export type ScrollingMessageAlertType = typeof ScrollingMessageAlertTypeSchema.infer

export const ScrollingMessageViewModelSchema = type({
  'alertType?': ScrollingMessageAlertTypeSchema,
  'content?': 'string | null',
  'displayFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'displayTo?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'verticalAlignment?': VerticalAlignmentSchema,
  '+': 'reject',
})

export type ScrollingMessageViewModel = typeof ScrollingMessageViewModelSchema.infer

export const SoundsSchema = type("'NewSlide' | 'DivisionBell' | 'Alert' | 'GenericBeep'")

export type Sounds = typeof SoundsSchema.infer

export const SlideTypeSchema = type(
  "'Debate' | 'Division' | 'OralQuestionTime' | 'UrgentQuestion' | 'Statement' | 'Prayers' | 'HouseRisen' | 'Generic' | 'NotSitting' | 'PrimeMinistersQuestions' | 'PointsOfOrder' | 'BlankSlide'",
)

export type SlideType = typeof SlideTypeSchema.infer

export const SlideViewModelSchema = type({
  'carouselDisplaySeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'carouselOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lines?': type(type(LineViewModelSchema).array()).or('null'),
  'slideTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'soundToPlay?': SoundsSchema,
  'speakerTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'type?': SlideTypeSchema,
  '+': 'reject',
})

export type SlideViewModel = typeof SlideViewModelSchema.infer

export const MessageViewModelSchema = type({
  'annunciatorDisabled?': 'boolean',
  'annunciatorType?': AnnunciatorMessageTypeSchema,
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isSecurityOverride?': 'boolean',
  'publishTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'scrollingMessages?': type(type(ScrollingMessageViewModelSchema).array()).or('null'),
  'showCommonsBell?': 'boolean',
  'showLordsBell?': 'boolean',
  'slides?': type(type(SlideViewModelSchema).array()).or('null'),
  '+': 'reject',
})

export type MessageViewModel = typeof MessageViewModelSchema.infer

export const getApiMessageMessageAnnunciatorCurrentHandler = defineHandler({
  param: { '~standard': type({ annunciator: AnnunciatorMessageTypeSchema })['~standard'] },
  response: { '~standard': MessageViewModelSchema['~standard'] },
})

export const getApiMessageMessageAnnunciatorDateHandler = defineHandler({
  param: {
    '~standard': type({
      annunciator: AnnunciatorMessageTypeSchema,
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MessageViewModelSchema['~standard'] },
})
