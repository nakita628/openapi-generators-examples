import * as v from 'valibot'

export const AnnunciatorMessageTypeSchema = v.pipe(
  v.picklist(['CommonsMain', 'LordsMain']),
  v.metadata({ ref: 'AnnunciatorMessageType' }),
)

export type AnnunciatorMessageType = v.InferOutput<typeof AnnunciatorMessageTypeSchema>

export const ContentStyleSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ContentStyle' }),
)

export type ContentStyle = v.InferOutput<typeof ContentStyleSchema>

export const ContentTypeSchema = v.pipe(
  v.picklist(['Generic', 'Member', 'OralQuestionTime', 'AnsweringBody', 'Bill']),
  v.metadata({ ref: 'ContentType' }),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const HorizontalAlignmentSchema = v.pipe(
  v.picklist(['Left', 'Right', 'Centre']),
  v.metadata({ ref: 'HorizontalAlignment' }),
)

export type HorizontalAlignment = v.InferOutput<typeof HorizontalAlignmentSchema>

export const HouseMembershipViewModelSchema = v.pipe(
  v.partial(v.strictObject({ membershipFrom: v.nullable(v.string()) })),
  v.metadata({ ref: 'HouseMembershipViewModel' }),
)

export type HouseMembershipViewModel = v.InferOutput<typeof HouseMembershipViewModelSchema>

export const PartyViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      backgroundColour: v.nullable(v.string()),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PartyViewModel' }),
)

export type PartyViewModel = v.InferOutput<typeof PartyViewModelSchema>

export const MemberViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      latestHouseMembership: HouseMembershipViewModelSchema,
      latestParty: PartyViewModelSchema,
      nameAddressAs: v.nullable(v.string()),
      nameDisplayAs: v.nullable(v.string()),
      nameFullTitle: v.nullable(v.string()),
      nameListAs: v.nullable(v.string()),
      thumbnailUrl: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'MemberViewModel' }),
)

export type MemberViewModel = v.InferOutput<typeof MemberViewModelSchema>

export const VerticalAlignmentSchema = v.pipe(
  v.picklist(['Top', 'Middle', 'Bottom']),
  v.metadata({ ref: 'VerticalAlignment' }),
)

export type VerticalAlignment = v.InferOutput<typeof VerticalAlignmentSchema>

export const LineViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      content: v.nullable(v.string()),
      contentAdditionalJson: v.nullable(v.string()),
      contentType: ContentTypeSchema,
      contentUrl: v.nullable(v.string()),
      displayOrder: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      forceCapitalisation: v.boolean(),
      horizontalAlignment: HorizontalAlignmentSchema,
      member: MemberViewModelSchema,
      style: ContentStyleSchema,
      verticalAlignment: VerticalAlignmentSchema,
    }),
  ),
  v.metadata({ ref: 'LineViewModel' }),
)

export type LineViewModel = v.InferOutput<typeof LineViewModelSchema>

export const ScrollingMessageAlertTypeSchema = v.pipe(
  v.picklist(['Standard', 'SecondaryChamber', 'Alert', 'SecurityNormal', 'SecurityHigh']),
  v.metadata({ ref: 'ScrollingMessageAlertType' }),
)

export type ScrollingMessageAlertType = v.InferOutput<typeof ScrollingMessageAlertTypeSchema>

export const ScrollingMessageViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      alertType: ScrollingMessageAlertTypeSchema,
      content: v.nullable(v.string()),
      displayFrom: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      displayTo: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      verticalAlignment: VerticalAlignmentSchema,
    }),
  ),
  v.metadata({ ref: 'ScrollingMessageViewModel' }),
)

export type ScrollingMessageViewModel = v.InferOutput<typeof ScrollingMessageViewModelSchema>

export const SoundsSchema = v.pipe(
  v.picklist(['NewSlide', 'DivisionBell', 'Alert', 'GenericBeep']),
  v.metadata({ ref: 'Sounds' }),
)

export type Sounds = v.InferOutput<typeof SoundsSchema>

export const SlideTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'SlideType' }),
)

export type SlideType = v.InferOutput<typeof SlideTypeSchema>

export const SlideViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      carouselDisplaySeconds: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      carouselOrder: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      lines: v.nullable(v.array(LineViewModelSchema)),
      slideTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      soundToPlay: SoundsSchema,
      speakerTime: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      type: SlideTypeSchema,
    }),
  ),
  v.metadata({ ref: 'SlideViewModel' }),
)

export type SlideViewModel = v.InferOutput<typeof SlideViewModelSchema>

export const MessageViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      annunciatorDisabled: v.boolean(),
      annunciatorType: AnnunciatorMessageTypeSchema,
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isSecurityOverride: v.boolean(),
      publishTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scrollingMessages: v.nullable(v.array(ScrollingMessageViewModelSchema)),
      showCommonsBell: v.boolean(),
      showLordsBell: v.boolean(),
      slides: v.nullable(v.array(SlideViewModelSchema)),
    }),
  ),
  v.metadata({ ref: 'MessageViewModel' }),
)

export type MessageViewModel = v.InferOutput<typeof MessageViewModelSchema>
