import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AnnunciatorMessageTypeSchema = Schema.Literals(['CommonsMain', 'LordsMain'])

export type AnnunciatorMessageType = Schema.Schema.Type<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = Schema.Literals([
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

export type ContentStyle = Schema.Schema.Type<typeof ContentStyleSchema>

export const ContentTypeSchema = Schema.Literals([
  'Generic',
  'Member',
  'OralQuestionTime',
  'AnsweringBody',
  'Bill',
])

export type ContentType = Schema.Schema.Type<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = Schema.Literals(['Left', 'Right', 'Centre'])

export type HorizontalAlignment = Schema.Schema.Type<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = Schema.StructWithRest(
  Schema.Struct({ membershipFrom: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['membershipFrom'].includes(key))),
)

export type HouseMembershipViewModel = Schema.Schema.Type<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    backgroundColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['backgroundColour', 'id', 'name'].includes(key)),
  ),
)

export type PartyViewModel = Schema.Schema.Type<typeof PartyViewModelSchema>

export const MemberViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    latestHouseMembership: Schema.optionalKey(HouseMembershipViewModelSchema),
    latestParty: Schema.optionalKey(PartyViewModelSchema),
    nameAddressAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameDisplayAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameFullTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameListAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    thumbnailUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'latestHouseMembership',
        'latestParty',
        'nameAddressAs',
        'nameDisplayAs',
        'nameFullTitle',
        'nameListAs',
        'thumbnailUrl',
      ].includes(key),
    ),
  ),
)

export type MemberViewModel = Schema.Schema.Type<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = Schema.Literals(['Top', 'Middle', 'Bottom'])

export type VerticalAlignment = Schema.Schema.Type<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentAdditionalJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
    contentType: Schema.optionalKey(ContentTypeSchema),
    contentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    forceCapitalisation: Schema.optionalKey(Schema.Boolean),
    horizontalAlignment: Schema.optionalKey(HorizontalAlignmentSchema),
    member: Schema.optionalKey(MemberViewModelSchema),
    style: Schema.optionalKey(ContentStyleSchema),
    verticalAlignment: Schema.optionalKey(VerticalAlignmentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'content',
        'contentAdditionalJson',
        'contentType',
        'contentUrl',
        'displayOrder',
        'forceCapitalisation',
        'horizontalAlignment',
        'member',
        'style',
        'verticalAlignment',
      ].includes(key),
    ),
  ),
)

export type LineViewModel = Schema.Schema.Type<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = Schema.Literals([
  'Standard',
  'SecondaryChamber',
  'Alert',
  'SecurityNormal',
  'SecurityHigh',
])

export type ScrollingMessageAlertType = Schema.Schema.Type<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    alertType: Schema.optionalKey(ScrollingMessageAlertTypeSchema),
    content: Schema.optionalKey(Schema.NullOr(Schema.String)),
    displayFrom: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    displayTo: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    verticalAlignment: Schema.optionalKey(VerticalAlignmentSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['alertType', 'content', 'displayFrom', 'displayTo', 'id', 'verticalAlignment'].includes(key),
    ),
  ),
)

export type ScrollingMessageViewModel = Schema.Schema.Type<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = Schema.Literals(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep'])

export type Sounds = Schema.Schema.Type<typeof SoundsSchema>

export const SlideTypeSchema = Schema.Literals([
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

export type SlideType = Schema.Schema.Type<typeof SlideTypeSchema>

export const SlideViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    carouselDisplaySeconds: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt32())),
    ),
    carouselOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lines: Schema.optionalKey(Schema.NullOr(Schema.Array(LineViewModelSchema))),
    slideTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    soundToPlay: Schema.optionalKey(SoundsSchema),
    speakerTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    type: Schema.optionalKey(SlideTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'carouselDisplaySeconds',
        'carouselOrder',
        'id',
        'lines',
        'slideTime',
        'soundToPlay',
        'speakerTime',
        'type',
      ].includes(key),
    ),
  ),
)

export type SlideViewModel = Schema.Schema.Type<typeof SlideViewModelSchema>

export const MessageViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    annunciatorDisabled: Schema.optionalKey(Schema.Boolean),
    annunciatorType: Schema.optionalKey(AnnunciatorMessageTypeSchema),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isSecurityOverride: Schema.optionalKey(Schema.Boolean),
    publishTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    scrollingMessages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ScrollingMessageViewModelSchema)),
    ),
    showCommonsBell: Schema.optionalKey(Schema.Boolean),
    showLordsBell: Schema.optionalKey(Schema.Boolean),
    slides: Schema.optionalKey(Schema.NullOr(Schema.Array(SlideViewModelSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'annunciatorDisabled',
        'annunciatorType',
        'id',
        'isSecurityOverride',
        'publishTime',
        'scrollingMessages',
        'showCommonsBell',
        'showLordsBell',
        'slides',
      ].includes(key),
    ),
  ),
)

export type MessageViewModel = Schema.Schema.Type<typeof MessageViewModelSchema>

export const getApiMessageMessageAnnunciatorCurrentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ annunciator: AnnunciatorMessageTypeSchema })),
  response: Schema.toStandardSchemaV1(MessageViewModelSchema),
})

export const getApiMessageMessageAnnunciatorDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      annunciator: AnnunciatorMessageTypeSchema,
      date: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MessageViewModelSchema),
})
