import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type Actions = v.InferOutput<typeof ActionsSchema>

export const ActionsCommentsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ActionsComments = v.InferOutput<typeof ActionsCommentsSchema>

export const ActionsTextSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ActionsText = v.InferOutput<typeof ActionsTextSchema>

export const BoardsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idBoardSource: v.pipe(
      v.string(),
      v.description('The id of the board to copy into the new board'),
    ),
    idOrganization: v.pipe(
      v.string(),
      v.description('The id or name of the organization to add the board to.'),
    ),
    keepFromSource: v.pipe(v.string(), v.description('Components of the source board to copy.')),
    'labelNames/blue': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/green': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/orange': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    'labelNames/purple': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    'labelNames/red': v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'labelNames/yellow': v.pipe(
      v.string(),
      v.description('a string with a length from 0 to 16384'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    powerUps: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
    ),
    'prefs/background': v.pipe(
      v.string(),
      v.description('A standard background name, or the id of a custom background'),
    ),
    'prefs/calendarFeedEnabled': v.pipe(v.string(), v.description(' true or false')),
    'prefs/cardAging': v.pipe(v.string(), v.description('One of: pirate or regular')),
    'prefs/cardCovers': v.pipe(v.string(), v.description(' true or false')),
    'prefs/comments': v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    'prefs/invitations': v.pipe(v.string(), v.description('One of: admins or members')),
    'prefs/permissionLevel': v.pipe(v.string(), v.description('One of: org, private or public')),
    'prefs/selfJoin': v.pipe(v.string(), v.description(' true or false')),
    'prefs/voting': v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    prefs_background: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    prefs_cardAging: v.pipe(v.string(), v.description('One of: pirate or regular')),
    prefs_cardCovers: v.pipe(v.string(), v.description(' true or false')),
    prefs_comments: v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    prefs_invitations: v.pipe(v.string(), v.description('One of: admins or members')),
    prefs_permissionLevel: v.pipe(v.string(), v.description('One of: org, private or public')),
    prefs_selfJoin: v.pipe(v.string(), v.description(' true or false')),
    prefs_voting: v.pipe(
      v.string(),
      v.description('One of: disabled, members, observers, org or public'),
    ),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type Boards = v.InferOutput<typeof BoardsSchema>

export const BoardsChecklistsSchema = v.partial(
  v.object({ name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type BoardsChecklists = v.InferOutput<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type BoardsClosed = v.InferOutput<typeof BoardsClosedSchema>

export const BoardsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type BoardsDesc = v.InferOutput<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type BoardsIdOrganization = v.InferOutput<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
  }),
)

export type BoardsLabels = v.InferOutput<typeof BoardsLabelsSchema>

export const BoardsListsSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type BoardsLists = v.InferOutput<typeof BoardsListsSchema>

export const BoardsMembersSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('An email address')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type BoardsMembers = v.InferOutput<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = v.partial(
  v.object({
    member_fields: v.pipe(
      v.string(),
      v.description(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type BoardsMemberships = v.InferOutput<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type BoardsName = v.InferOutput<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
  }),
)

export type BoardsPowerUps = v.InferOutput<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type BoardsSubscribed = v.InferOutput<typeof BoardsSubscribedSchema>

export const CardsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    due: v.pipe(v.string(), v.description('A date, or null')),
    fileSource: v.pipe(v.string(), v.description('A file')),
    idAttachmentCover: v.pipe(
      v.string(),
      v.description(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
    ),
    idBoard: v.pipe(v.string(), v.description('id of the board the card should be moved to')),
    idCardSource: v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
    idLabels: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    idList: v.pipe(v.string(), v.description('id of the list that the card should be added to')),
    idMembers: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    keepFromSource: v.pipe(
      v.string(),
      v.description('Properties of the card to copy over from the source.'),
    ),
    labels: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
      ),
    ),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
    urlSource: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type Cards = v.InferOutput<typeof CardsSchema>

export const CardsActionsCommentsSchema = v.partial(
  v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsActionsComments = v.InferOutput<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = v.partial(
  v.object({
    file: v.pipe(v.string(), v.description('A file')),
    mimeType: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
    url: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type CardsAttachments = v.InferOutput<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsChecklistCheckItem = v.InferOutput<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsChecklistCheckItemName = v.InferOutput<typeof CardsChecklistCheckItemNameSchema>

export const CardsChecklistCheckItemPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsChecklistCheckItemPos = v.InferOutput<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
  }),
)

export type CardsChecklistCheckItemState = v.InferOutput<typeof CardsChecklistCheckItemStateSchema>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = v.partial(
  v.object({
    idChecklist: v.pipe(v.string(), v.description('An id, or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    state: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
  }),
)

export type CardsChecklistIdChecklistCurrentCheckItem = v.InferOutput<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = v.partial(
  v.object({
    idChecklistSource: v.pipe(
      v.string(),
      v.description('The id of the source checklist to copy into a new checklist.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    value: v.pipe(
      v.string(),
      v.description('The id of the checklist to add to the card, or null to create a new one.'),
    ),
  }),
)

export type CardsChecklists = v.InferOutput<typeof CardsChecklistsSchema>

export const CardsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type CardsClosed = v.InferOutput<typeof CardsClosedSchema>

export const CardsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type CardsDesc = v.InferOutput<typeof CardsDescSchema>

export const CardsDueSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('A date, or null')) }),
)

export type CardsDue = v.InferOutput<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'Id of the image attachment of this card to use as its cover, or null for no cover',
      ),
    ),
  }),
)

export type CardsIdAttachmentCover = v.InferOutput<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = v.partial(
  v.object({
    idList: v.pipe(
      v.string(),
      v.description('id of the list that the card should be moved to on the new board'),
    ),
    value: v.pipe(v.string(), v.description('id of the board the card should be moved to')),
  }),
)

export type CardsIdBoard = v.InferOutput<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('The id of the label to add')) }),
)

export type CardsIdLabels = v.InferOutput<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('id of the list the card should be moved to')),
  }),
)

export type CardsIdList = v.InferOutput<typeof CardsIdListSchema>

export const CardsIdMembersSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('The id of the member to add to the card')) }),
)

export type CardsIdMembers = v.InferOutput<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    value: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
  }),
)

export type CardsLabels = v.InferOutput<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('The id of the member to vote &#39;yes&#39; on the card'),
    ),
  }),
)

export type CardsMembersVoted = v.InferOutput<typeof CardsMembersVotedSchema>

export const CardsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type CardsName = v.InferOutput<typeof CardsNameSchema>

export const CardsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type CardsPos = v.InferOutput<typeof CardsPosSchema>

export const CardsStickersSchema = v.partial(
  v.object({
    image: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    left: v.pipe(v.string(), v.description('undefined')),
    rotate: v.pipe(v.string(), v.description('undefined')),
    top: v.pipe(v.string(), v.description('undefined')),
    zIndex: v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
  }),
)

export type CardsStickers = v.InferOutput<typeof CardsStickersSchema>

export const CardsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type CardsSubscribed = v.InferOutput<typeof CardsSubscribedSchema>

export const ChecklistsSchema = v.partial(
  v.object({
    idBoard: v.pipe(
      v.string(),
      v.description('id of the board that the checklist should be added to'),
    ),
    idCard: v.pipe(
      v.string(),
      v.description('id of the card that the checklist should be added to'),
    ),
    idChecklistSource: v.pipe(
      v.string(),
      v.description('The id of the source checklist to copy into a new checklist.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type Checklists = v.InferOutput<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = v.partial(
  v.object({
    checked: v.pipe(v.string(), v.description(' true or false')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ChecklistsCheckItems = v.InferOutput<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The id of the card that the checklist is on')),
  }),
)

export type ChecklistsIdCard = v.InferOutput<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ChecklistsName = v.InferOutput<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ChecklistsPos = v.InferOutput<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesBlue = v.InferOutput<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesGreen = v.InferOutput<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesOrange = v.InferOutput<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesPurple = v.InferOutput<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesRed = v.InferOutput<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelNamesYellow = v.InferOutput<typeof LabelNamesYellowSchema>

export const LabelsSchema = v.partial(
  v.object({
    color: v.pipe(v.string(), v.description('A valid label color or null')),
    idBoard: v.pipe(v.string(), v.description('An id')),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
  }),
)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const LabelsColorSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('A valid label color or null')) }),
)

export type LabelsColor = v.InferOutput<typeof LabelsColorSchema>

export const LabelsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type LabelsName = v.InferOutput<typeof LabelsNameSchema>

export const ListsSchema = v.partial(
  v.object({
    closed: v.pipe(v.string(), v.description(' true or false')),
    idBoard: v.pipe(v.string(), v.description('id of the board that the list should be added to')),
    idListSource: v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    subscribed: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type Lists = v.InferOutput<typeof ListsSchema>

export const ListsCardsSchema = v.partial(
  v.object({
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    due: v.pipe(v.string(), v.description('A date, or null')),
    idMembers: v.pipe(
      v.string(),
      v.description('A comma-separated list of objectIds, 24-character hex strings'),
    ),
    labels: v.pipe(
      v.string(),
      v.description('all or a comma-separated list of: blue, green, orange, purple, red or yellow'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
  }),
)

export type ListsCards = v.InferOutput<typeof ListsCardsSchema>

export const ListsClosedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type ListsClosed = v.InferOutput<typeof ListsClosedSchema>

export const ListsIdBoardSchema = v.partial(
  v.object({
    pos: v.pipe(v.string(), v.description('position of the list on the new board')),
    value: v.pipe(v.string(), v.description('id of the board the list should be moved to')),
  }),
)

export type ListsIdBoard = v.InferOutput<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = v.partial(
  v.object({
    idBoard: v.pipe(v.string(), v.description('id of the board that the cards should be moved to')),
  }),
)

export type ListsMoveAllCards = v.InferOutput<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type ListsName = v.InferOutput<typeof ListsNameSchema>

export const ListsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type ListsPos = v.InferOutput<typeof ListsPosSchema>

export const ListsSubscribedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type ListsSubscribed = v.InferOutput<typeof ListsSubscribedSchema>

export const MembersSchema = v.partial(
  v.object({
    avatarSource: v.pipe(v.string(), v.description('One of: gravatar, none or upload')),
    bio: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    initials: v.pipe(
      v.string(),
      v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
    ),
    'prefs/colorBlind': v.pipe(v.string(), v.description(' true or false')),
    'prefs/locale': v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
    'prefs/minutesBetweenSummaries': v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')),
    username: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type Members = v.InferOutput<typeof MembersSchema>

export const MembersAvatarSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type MembersAvatar = v.InferOutput<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: gravatar, none or upload')) }),
)

export type MembersAvatarSource = v.InferOutput<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type MembersBio = v.InferOutput<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = v.partial(
  v.object({
    brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
    file: v.pipe(v.string(), v.description('A file')),
    tile: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type MembersBoardBackgrounds = v.InferOutput<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = v.partial(
  v.object({
    idBoard: v.pipe(v.string(), v.description('The id of the board to star')),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersBoardStars = v.InferOutput<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('An id')) }),
)

export type MembersBoardStarsIdBoard = v.InferOutput<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersBoardStarsPos = v.InferOutput<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = v.partial(
  v.object({
    brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
    file: v.pipe(v.string(), v.description('A file')),
    tile: v.pipe(v.string(), v.description(' true or false')),
  }),
)

export type MembersCustomBoardBackgrounds = v.InferOutput<
  typeof MembersCustomBoardBackgroundsSchema
>

export const MembersCustomEmojiSchema = v.partial(
  v.object({
    file: v.pipe(v.string(), v.description('A file')),
    name: v.pipe(v.string(), v.description('a string with a length from 2 to 64')),
  }),
)

export type MembersCustomEmoji = v.InferOutput<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type MembersCustomStickers = v.InferOutput<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
  }),
)

export type MembersFullName = v.InferOutput<typeof MembersFullNameSchema>

export const MembersInitialsSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
    ),
  }),
)

export type MembersInitials = v.InferOutput<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('Type of message dismissed')) }),
)

export type MembersOneTimeMessagesDismissed = v.InferOutput<
  typeof MembersOneTimeMessagesDismissedSchema
>

export const MembersSavedSearchesSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('A non-empty string with at least one non-space character'),
    ),
    pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    query: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
  }),
)

export type MembersSavedSearches = v.InferOutput<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A non-empty string with at least one non-space character'),
    ),
  }),
)

export type MembersSavedSearchesName = v.InferOutput<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
  }),
)

export type MembersSavedSearchesPos = v.InferOutput<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
)

export type MembersSavedSearchesQuery = v.InferOutput<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type MembersUsername = v.InferOutput<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: bottom or top')) }),
)

export type MyPrefsEmailPosition = v.InferOutput<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('An id')) }),
)

export type MyPrefsIdEmailList = v.InferOutput<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowListGuide = v.InferOutput<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebar = v.InferOutput<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarActivity = v.InferOutput<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarBoardActions = v.InferOutput<
  typeof MyPrefsShowSidebarBoardActionsSchema
>

export const MyPrefsShowSidebarMembersSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type MyPrefsShowSidebarMembers = v.InferOutput<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = v.partial(
  v.object({ unread: v.pipe(v.string(), v.description(' true or false')) }),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const NotificationsUnreadSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type NotificationsUnread = v.InferOutput<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = v.partial(
  v.object({
    desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    displayName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    'prefs/associatedDomain': v.pipe(
      v.string(),
      v.description('The google apps domain to link this org to.'),
    ),
    'prefs/boardVisibilityRestrict/org': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/boardVisibilityRestrict/private': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/boardVisibilityRestrict/public': v.pipe(
      v.string(),
      v.description('One of: admin, none or org'),
    ),
    'prefs/externalMembersDisabled': v.pipe(v.string(), v.description(' true or false')),
    'prefs/googleAppsVersion': v.pipe(v.string(), v.description('a number from 1 to 2')),
    'prefs/orgInviteRestrict': v.pipe(
      v.string(),
      v.description('An email address with optional expansion tokens'),
    ),
    'prefs/permissionLevel': v.pipe(v.string(), v.description('One of: private or public')),
    website: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const OrganizationsDescSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type OrganizationsDesc = v.InferOutput<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
  }),
)

export type OrganizationsDisplayName = v.InferOutput<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = v.partial(
  v.object({ file: v.pipe(v.string(), v.description('A file')) }),
)

export type OrganizationsLogo = v.InferOutput<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.description('An email address')),
    fullName: v.pipe(
      v.string(),
      v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type OrganizationsMembers = v.InferOutput<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type OrganizationsMembersDeactivated = v.InferOutput<
  typeof OrganizationsMembersDeactivatedSchema
>

export const OrganizationsMembershipsSchema = v.partial(
  v.object({
    member_fields: v.pipe(
      v.string(),
      v.description(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
    ),
    type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
  }),
)

export type OrganizationsMemberships = v.InferOutput<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      ),
    ),
  }),
)

export type OrganizationsName = v.InferOutput<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
  }),
)

export type OrganizationsWebsite = v.InferOutput<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
  }),
)

export type PrefsAssociatedDomain = v.InferOutput<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('A standard background name, or the id of a custom background'),
    ),
  }),
)

export type PrefsBackground = v.InferOutput<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: admin, none or org')) }),
)

export type PrefsBoardVisibilityRestrict = v.InferOutput<typeof PrefsBoardVisibilityRestrictSchema>

export const PrefsCalendarFeedEnabledSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsCalendarFeedEnabled = v.InferOutput<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: pirate or regular')) }),
)

export type PrefsCardAging = v.InferOutput<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsCardCovers = v.InferOutput<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsColorBlind = v.InferOutput<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
  }),
)

export type PrefsComments = v.InferOutput<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsExternalMembersDisabled = v.InferOutput<typeof PrefsExternalMembersDisabledSchema>

export const PrefsGoogleAppsVersionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a number from 1 to 2')) }),
)

export type PrefsGoogleAppsVersion = v.InferOutput<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: admins or members')) }),
)

export type PrefsInvitations = v.InferOutput<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 255')) }),
)

export type PrefsLocale = v.InferOutput<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')) }),
)

export type PrefsMinutesBetweenSummaries = v.InferOutput<typeof PrefsMinutesBetweenSummariesSchema>

export const PrefsOrgInviteRestrictSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
  }),
)

export type PrefsOrgInviteRestrict = v.InferOutput<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: private or public')) }),
)

export type PrefsPermissionLevel = v.InferOutput<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type PrefsSelfJoin = v.InferOutput<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
  }),
)

export type PrefsVoting = v.InferOutput<typeof PrefsVotingSchema>

export const SessionsSchema = v.partial(
  v.object({
    idBoard: v.pipe(
      v.string(),
      v.description(
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
      ),
    ),
    status: v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
  }),
)

export type Sessions = v.InferOutput<typeof SessionsSchema>

export const SessionsStatusSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('One of: active, disconnected or idle')) }),
)

export type SessionsStatus = v.InferOutput<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = v.partial(
  v.object({
    callbackURL: v.pipe(
      v.string(),
      v.description('A valid URL that is reachable with a HEAD request'),
    ),
    description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idModel: v.pipe(v.string(), v.description('id of the model to be monitored')),
  }),
)

export type TokensWebhooks = v.InferOutput<typeof TokensWebhooksSchema>

export const WebhooksSchema = v.partial(
  v.object({
    active: v.pipe(v.string(), v.description(' true or false')),
    callbackURL: v.pipe(
      v.string(),
      v.description('A valid URL that is reachable with a HEAD request'),
    ),
    description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    idModel: v.pipe(v.string(), v.description('id of the model that should be hooked')),
  }),
)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const WebhooksActiveSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description(' true or false')) }),
)

export type WebhooksActive = v.InferOutput<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
  }),
)

export type WebhooksCallbackURL = v.InferOutput<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')) }),
)

export type WebhooksDescription = v.InferOutput<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = v.partial(
  v.object({ value: v.pipe(v.string(), v.description('id of the model to be monitored')) }),
)

export type WebhooksIdModel = v.InferOutput<typeof WebhooksIdModelSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
export const ApiTokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const BoardsMembersRequestBody = {
  content: { 'application/json': { schema: BoardsMembersSchema } },
  description: 'Attributes of "Boards Members" to be updated.',
  required: true,
}
export const OrganizationsMembersRequestBody = {
  content: { 'application/json': { schema: OrganizationsMembersSchema } },
  description: 'Attributes of "Organizations Members" to be updated.',
  required: true,
}
export const PrefsBoardVisibilityRestrictRequestBody = {
  content: { 'application/json': { schema: PrefsBoardVisibilityRestrictSchema } },
  description: 'Attributes of "Prefs Board Visibility Restrict" to be updated.',
  required: true,
}
export const PrefsPermissionLevelRequestBody = {
  content: { 'application/json': { schema: PrefsPermissionLevelSchema } },
  description: 'Attributes of "Prefs Permission Level" to be updated.',
  required: true,
}
export const WebhooksRequestBody = {
  content: { 'application/json': { schema: WebhooksSchema } },
  description: 'Attributes of "Webhooks" to be updated.',
  required: true,
}

export const getActionsIdActionHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({
    display: v.optional(v.string()),
    entities: v.optional(v.string()),
    fields: v.optional(v.string(), 'all'),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putActionsIdActionHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ActionsSchema,
})

export const deleteActionsIdActionHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionBoardHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionBoardFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionCardHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionCardFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionDisplayHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionEntitiesHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionListHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionListFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionMemberHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionMemberFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionMemberCreatorHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionMemberCreatorFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getActionsIdActionOrganizationHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getActionsIdActionOrganizationFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putActionsIdActionTextHandler = defineHandler({
  param: v.object({ idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ActionsTextSchema,
})

export const getActionsIdActionFieldHandler = defineHandler({
  param: v.object({ idAction: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBatchHandler = defineHandler({
  query: v.object({ urls: v.string(), key: v.string(), token: v.string() }),
})

export const postBoardsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsSchema,
})

export const getBoardsIdBoardHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_display: v.optional(v.string()),
    actions_format: v.optional(v.string(), 'list'),
    actions_since: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    action_fields: v.optional(v.string(), 'all'),
    action_member: v.optional(v.string()),
    action_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    action_memberCreator: v.optional(v.string()),
    action_memberCreator_fields: v.optional(
      v.string(),
      'avatarHash, fullName, initials and username',
    ),
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    card_attachments: v.optional(v.string()),
    card_attachment_fields: v.optional(v.string(), 'all'),
    card_checklists: v.optional(v.string(), 'none'),
    card_stickers: v.optional(v.string()),
    boardStars: v.optional(v.string(), 'none'),
    labels: v.optional(v.string(), 'none'),
    label_fields: v.optional(v.string(), 'all'),
    labels_limit: v.optional(v.string(), '50'),
    lists: v.optional(v.string(), 'none'),
    list_fields: v.optional(v.string(), 'all'),
    memberships: v.optional(v.string(), 'none'),
    memberships_member: v.optional(v.string()),
    memberships_member_fields: v.optional(v.string(), 'fullName and username'),
    members: v.optional(v.string(), 'none'),
    member_fields: v.optional(v.string(), 'avatarHash, initials, fullName, username and confirmed'),
    membersInvited: v.optional(v.string(), 'none'),
    membersInvited_fields: v.optional(v.string(), 'avatarHash, initials, fullName and username'),
    checklists: v.optional(v.string(), 'none'),
    checklist_fields: v.optional(v.string(), 'all'),
    organization: v.optional(v.string()),
    organization_fields: v.optional(v.string(), 'name and displayName'),
    organization_memberships: v.optional(v.string(), 'none'),
    myPrefs: v.optional(v.string()),
    fields: v.optional(
      v.string(),
      'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
    ),
    key: v.string(),
    token: v.string(),
  }),
})

export const putBoardsIdBoardHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsSchema,
})

export const getBoardsIdBoardActionsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    format: v.optional(v.string(), 'list'),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    idModels: v.optional(v.string()),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getBoardsIdBoardBoardStarsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'mine'), key: v.string(), token: v.string() }),
})

export const postBoardsIdBoardCalendarKeyGenerateHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardCardsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    stickers: v.optional(v.string()),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    limit: v.optional(v.string()),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    filter: v.optional(v.string(), 'visible'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getBoardsIdBoardCardsFilterHandler = defineHandler({
  param: v.object({ idBoard: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardCardsIdCardHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idCard: v.string() }),
  query: v.object({
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_display: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    action_fields: v.optional(v.string(), 'all'),
    action_memberCreator_fields: v.optional(
      v.string(),
      'avatarHash, fullName, initials and username',
    ),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, initials, fullName and username'),
    checkItemStates: v.optional(v.string()),
    checkItemState_fields: v.optional(v.string(), 'all'),
    labels: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    checklist_fields: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getBoardsIdBoardChecklistsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    checkItems: v.optional(v.string(), 'all'),
    checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postBoardsIdBoardChecklistsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsChecklistsSchema,
})

export const putBoardsIdBoardClosedHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsClosedSchema,
})

export const getBoardsIdBoardDeltasHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    tags: v.string(),
    ixLastUpdate: v.string(),
    key: v.string(),
    token: v.string(),
  }),
})

export const putBoardsIdBoardDescHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsDescSchema,
})

export const postBoardsIdBoardEmailKeyGenerateHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putBoardsIdBoardIdOrganizationHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsIdOrganizationSchema,
})

export const putBoardsIdBoardLabelNamesBlueHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesBlueSchema,
})

export const putBoardsIdBoardLabelNamesGreenHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesGreenSchema,
})

export const putBoardsIdBoardLabelNamesOrangeHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesOrangeSchema,
})

export const putBoardsIdBoardLabelNamesPurpleHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesPurpleSchema,
})

export const putBoardsIdBoardLabelNamesRedHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesRedSchema,
})

export const putBoardsIdBoardLabelNamesYellowHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelNamesYellowSchema,
})

export const getBoardsIdBoardLabelsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postBoardsIdBoardLabelsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsLabelsSchema,
})

export const getBoardsIdBoardLabelsIdLabelHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idLabel: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardListsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    filter: v.optional(v.string(), 'open'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postBoardsIdBoardListsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsListsSchema,
})

export const getBoardsIdBoardListsFilterHandler = defineHandler({
  param: v.object({ idBoard: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postBoardsIdBoardMarkAsViewedHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardMembersHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'fullName and username'),
    activity: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const putBoardsIdBoardMembersHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsMembersSchema,
})

export const getBoardsIdBoardMembersFilterHandler = defineHandler({
  param: v.object({ idBoard: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsMembersSchema,
})

export const deleteBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardMembersIdMemberCardsHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idMember: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    board: v.optional(v.string()),
    board_fields: v.optional(
      v.string(),
      'name, desc, closed, idOrganization, pinned, url and prefs',
    ),
    list: v.optional(v.string()),
    list_fields: v.optional(v.string(), 'all'),
    filter: v.optional(v.string(), 'visible'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getBoardsIdBoardMembersInvitedHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardMembersInvitedFieldHandler = defineHandler({
  param: v.object({ idBoard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardMembershipsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'fullName and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idMembership: v.string() }),
  query: v.object({
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'fullName and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ idBoard: v.string(), idMembership: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsMembershipsSchema,
})

export const getBoardsIdBoardMyPrefsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putBoardsIdBoardMyPrefsEmailPositionHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsEmailPositionSchema,
})

export const putBoardsIdBoardMyPrefsIdEmailListHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsIdEmailListSchema,
})

export const putBoardsIdBoardMyPrefsShowListGuideHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsShowListGuideSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsShowSidebarSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarActivityHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsShowSidebarActivitySchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsShowSidebarBoardActionsSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarMembersHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MyPrefsShowSidebarMembersSchema,
})

export const putBoardsIdBoardNameHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsNameSchema,
})

export const getBoardsIdBoardOrganizationHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getBoardsIdBoardOrganizationFieldHandler = defineHandler({
  param: v.object({ idBoard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postBoardsIdBoardPowerUpsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsPowerUpsSchema,
})

export const deleteBoardsIdBoardPowerUpsPowerUpHandler = defineHandler({
  param: v.object({ idBoard: v.string(), powerUp: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putBoardsIdBoardPrefsBackgroundHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsBackgroundSchema,
})

export const putBoardsIdBoardPrefsCalendarFeedEnabledHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsCalendarFeedEnabledSchema,
})

export const putBoardsIdBoardPrefsCardAgingHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsCardAgingSchema,
})

export const putBoardsIdBoardPrefsCardCoversHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsCardCoversSchema,
})

export const putBoardsIdBoardPrefsCommentsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsCommentsSchema,
})

export const putBoardsIdBoardPrefsInvitationsHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsInvitationsSchema,
})

export const putBoardsIdBoardPrefsPermissionLevelHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsPermissionLevelSchema,
})

export const putBoardsIdBoardPrefsSelfJoinHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsSelfJoinSchema,
})

export const putBoardsIdBoardPrefsVotingHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsVotingSchema,
})

export const putBoardsIdBoardSubscribedHandler = defineHandler({
  param: v.object({ idBoard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: BoardsSubscribedSchema,
})

export const getBoardsIdBoardFieldHandler = defineHandler({
  param: v.object({ idBoard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postCardsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsSchema,
})

export const getCardsIdCardHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_display: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    action_fields: v.optional(v.string(), 'all'),
    action_memberCreator_fields: v.optional(
      v.string(),
      'avatarHash, fullName, initials and username',
    ),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    membersVoted: v.optional(v.string()),
    memberVoted_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checkItemState_fields: v.optional(v.string(), 'all'),
    checklists: v.optional(v.string(), 'none'),
    checklist_fields: v.optional(v.string(), 'all'),
    board: v.optional(v.string()),
    board_fields: v.optional(
      v.string(),
      'name, desc, descData, closed, idOrganization, pinned, url and prefs',
    ),
    list: v.optional(v.string()),
    list_fields: v.optional(v.string(), 'all'),
    stickers: v.optional(v.string()),
    sticker_fields: v.optional(v.string(), 'all'),
    fields: v.optional(
      v.string(),
      'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
    ),
    key: v.string(),
    token: v.string(),
  }),
})

export const putCardsIdCardHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsSchema,
})

export const deleteCardsIdCardHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardActionsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'commentCard and updateCard:idList'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    format: v.optional(v.string(), 'list'),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    idModels: v.optional(v.string()),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postCardsIdCardActionsCommentsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ActionsCommentsSchema,
})

export const putCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: v.object({ idCard: v.string(), idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsActionsCommentsSchema,
})

export const deleteCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: v.object({ idCard: v.string(), idAction: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardAttachmentsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'all'),
    filter: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const postCardsIdCardAttachmentsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsAttachmentsSchema,
})

export const getCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: v.object({ idCard: v.string(), idAttachment: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const deleteCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: v.object({ idCard: v.string(), idAttachment: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardBoardHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getCardsIdCardBoardFieldHandler = defineHandler({
  param: v.object({ idCard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardCheckItemStatesHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklistCurrent: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistIdChecklistCurrentCheckItemSchema,
})

export const postCardsIdCardChecklistIdChecklistCheckItemHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistCheckItemSchema,
})

export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler =
  defineHandler({
    param: v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
    query: v.object({ key: v.string(), token: v.string() }),
  })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistCheckItemNameSchema,
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistCheckItemPosSchema,
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistCheckItemStateSchema,
})

export const getCardsIdCardChecklistsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    checkItems: v.optional(v.string(), 'all'),
    checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postCardsIdCardChecklistsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsChecklistsSchema,
})

export const deleteCardsIdCardChecklistsIdChecklistHandler = defineHandler({
  param: v.object({ idCard: v.string(), idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putCardsIdCardClosedHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsClosedSchema,
})

export const putCardsIdCardDescHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsDescSchema,
})

export const putCardsIdCardDueHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsDueSchema,
})

export const putCardsIdCardIdAttachmentCoverHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdAttachmentCoverSchema,
})

export const putCardsIdCardIdBoardHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdBoardSchema,
})

export const postCardsIdCardIdLabelsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdLabelsSchema,
})

export const deleteCardsIdCardIdLabelsIdLabelHandler = defineHandler({
  param: v.object({ idCard: v.string(), idLabel: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putCardsIdCardIdListHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdListSchema,
})

export const putCardsIdCardIdMembersHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdMembersSchema,
})

export const postCardsIdCardIdMembersHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsIdMembersSchema,
})

export const deleteCardsIdCardIdMembersIdMemberHandler = defineHandler({
  param: v.object({ idCard: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putCardsIdCardLabelsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsLabelsSchema,
})

export const postCardsIdCardLabelsHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsLabelsSchema,
})

export const deleteCardsIdCardLabelsColorHandler = defineHandler({
  param: v.object({ idCard: v.string(), color: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardListHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getCardsIdCardListFieldHandler = defineHandler({
  param: v.object({ idCard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postCardsIdCardMarkAssociatedNotificationsReadHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getCardsIdCardMembersHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getCardsIdCardMembersVotedHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postCardsIdCardMembersVotedHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsMembersVotedSchema,
})

export const deleteCardsIdCardMembersVotedIdMemberHandler = defineHandler({
  param: v.object({ idCard: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putCardsIdCardNameHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsNameSchema,
})

export const putCardsIdCardPosHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsPosSchema,
})

export const getCardsIdCardStickersHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const postCardsIdCardStickersHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsStickersSchema,
})

export const getCardsIdCardStickersIdStickerHandler = defineHandler({
  param: v.object({ idCard: v.string(), idSticker: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putCardsIdCardStickersIdStickerHandler = defineHandler({
  param: v.object({ idCard: v.string(), idSticker: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsStickersSchema,
})

export const deleteCardsIdCardStickersIdStickerHandler = defineHandler({
  param: v.object({ idCard: v.string(), idSticker: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putCardsIdCardSubscribedHandler = defineHandler({
  param: v.object({ idCard: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: CardsSubscribedSchema,
})

export const getCardsIdCardFieldHandler = defineHandler({
  param: v.object({ idCard: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postChecklistsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsSchema,
})

export const getChecklistsIdChecklistHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    checkItems: v.optional(v.string(), 'all'),
    checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putChecklistsIdChecklistHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsSchema,
})

export const deleteChecklistsIdChecklistHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getChecklistsIdChecklistBoardHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getChecklistsIdChecklistBoardFieldHandler = defineHandler({
  param: v.object({ idChecklist: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getChecklistsIdChecklistCardsHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    stickers: v.optional(v.string()),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    limit: v.optional(v.string()),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    filter: v.optional(v.string(), 'open'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getChecklistsIdChecklistCardsFilterHandler = defineHandler({
  param: v.object({ idChecklist: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'name, nameData, pos and state'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsCheckItemsSchema,
})

export const getChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: v.object({ idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'name, nameData, pos and state'),
    key: v.string(),
    token: v.string(),
  }),
})

export const deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: v.object({ idChecklist: v.string(), idCheckItem: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putChecklistsIdChecklistIdCardHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsIdCardSchema,
})

export const putChecklistsIdChecklistNameHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsNameSchema,
})

export const putChecklistsIdChecklistPosHandler = defineHandler({
  param: v.object({ idChecklist: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ChecklistsPosSchema,
})

export const getChecklistsIdChecklistFieldHandler = defineHandler({
  param: v.object({ idChecklist: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postLabelsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelsSchema,
})

export const getLabelsIdLabelHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putLabelsIdLabelHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelsSchema,
})

export const deleteLabelsIdLabelHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getLabelsIdLabelBoardHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getLabelsIdLabelBoardFieldHandler = defineHandler({
  param: v.object({ idLabel: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putLabelsIdLabelColorHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelsColorSchema,
})

export const putLabelsIdLabelNameHandler = defineHandler({
  param: v.object({ idLabel: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: LabelsNameSchema,
})

export const postListsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsSchema,
})

export const getListsIdListHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    board: v.optional(v.string()),
    board_fields: v.optional(
      v.string(),
      'name, desc, descData, closed, idOrganization, pinned, url and prefs',
    ),
    fields: v.optional(v.string(), 'name, closed, idBoard and pos'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putListsIdListHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsSchema,
})

export const getListsIdListActionsHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    format: v.optional(v.string(), 'list'),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    idModels: v.optional(v.string()),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postListsIdListArchiveAllCardsHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getListsIdListBoardHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getListsIdListBoardFieldHandler = defineHandler({
  param: v.object({ idList: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getListsIdListCardsHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    stickers: v.optional(v.string()),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    limit: v.optional(v.string()),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    filter: v.optional(v.string(), 'open'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postListsIdListCardsHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsCardsSchema,
})

export const getListsIdListCardsFilterHandler = defineHandler({
  param: v.object({ idList: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putListsIdListClosedHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsClosedSchema,
})

export const putListsIdListIdBoardHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsIdBoardSchema,
})

export const postListsIdListMoveAllCardsHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsMoveAllCardsSchema,
})

export const putListsIdListNameHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsNameSchema,
})

export const putListsIdListPosHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsPosSchema,
})

export const putListsIdListSubscribedHandler = defineHandler({
  param: v.object({ idList: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: ListsSubscribedSchema,
})

export const getListsIdListFieldHandler = defineHandler({
  param: v.object({ idList: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_display: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    action_fields: v.optional(v.string(), 'all'),
    action_since: v.optional(v.string()),
    action_before: v.optional(v.string()),
    cards: v.optional(v.string(), 'none'),
    card_fields: v.optional(v.string(), 'all'),
    card_members: v.optional(v.string()),
    card_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    card_attachments: v.optional(v.string()),
    card_attachment_fields: v.optional(v.string(), 'url and previews'),
    card_stickers: v.optional(v.string()),
    boards: v.optional(v.string()),
    board_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
    board_actions: v.optional(v.string()),
    board_actions_entities: v.optional(v.string()),
    board_actions_display: v.optional(v.string()),
    board_actions_format: v.optional(v.string(), 'list'),
    board_actions_since: v.optional(v.string()),
    board_actions_limit: v.optional(v.string(), '50'),
    board_action_fields: v.optional(v.string(), 'all'),
    board_lists: v.optional(v.string(), 'none'),
    board_memberships: v.optional(v.string(), 'none'),
    board_organization: v.optional(v.string()),
    board_organization_fields: v.optional(v.string(), 'name and displayName'),
    boardsInvited: v.optional(v.string()),
    boardsInvited_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
    boardStars: v.optional(v.string()),
    savedSearches: v.optional(v.string()),
    organizations: v.optional(v.string(), 'none'),
    organization_fields: v.optional(v.string(), 'all'),
    organization_paid_account: v.optional(v.string()),
    organizationsInvited: v.optional(v.string(), 'none'),
    organizationsInvited_fields: v.optional(v.string(), 'all'),
    notifications: v.optional(v.string()),
    notifications_entities: v.optional(v.string()),
    notifications_display: v.optional(v.string()),
    notifications_limit: v.optional(v.string(), '50'),
    notification_fields: v.optional(v.string(), 'all'),
    notification_memberCreator: v.optional(v.string()),
    notification_memberCreator_fields: v.optional(
      v.string(),
      'avatarHash, fullName, initials and username',
    ),
    notification_before: v.optional(v.string()),
    notification_since: v.optional(v.string()),
    tokens: v.optional(v.string(), 'none'),
    paid_account: v.optional(v.string()),
    boardBackgrounds: v.optional(v.string(), 'none'),
    customBoardBackgrounds: v.optional(v.string(), 'none'),
    customStickers: v.optional(v.string(), 'none'),
    customEmoji: v.optional(v.string(), 'none'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putMembersIdMemberHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSchema,
})

export const getMembersIdMemberActionsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    format: v.optional(v.string(), 'list'),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    idModels: v.optional(v.string()),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const postMembersIdMemberAvatarHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersAvatarSchema,
})

export const putMembersIdMemberAvatarSourceHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersAvatarSourceSchema,
})

export const putMembersIdMemberBioHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBioSchema,
})

export const getMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const postMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardBackgroundsSchema,
})

export const getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardBackgroundsSchema,
})

export const deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberBoardStarsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postMembersIdMemberBoardStarsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardStarsSchema,
})

export const getMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardStar: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardStar: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardStarsSchema,
})

export const deleteMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardStar: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardStar: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardStarsIdBoardSchema,
})

export const putMembersIdMemberBoardStarsIdBoardStarPosHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardStar: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersBoardStarsPosSchema,
})

export const getMembersIdMemberBoardsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    actions_format: v.optional(v.string(), 'list'),
    actions_since: v.optional(v.string()),
    action_fields: v.optional(v.string(), 'all'),
    memberships: v.optional(v.string(), 'none'),
    organization: v.optional(v.string()),
    organization_fields: v.optional(v.string(), 'name and displayName'),
    lists: v.optional(v.string(), 'none'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getMembersIdMemberBoardsFilterHandler = defineHandler({
  param: v.object({ idMember: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberBoardsInvitedHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getMembersIdMemberBoardsInvitedFieldHandler = defineHandler({
  param: v.object({ idMember: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberCardsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    stickers: v.optional(v.string()),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    limit: v.optional(v.string()),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    filter: v.optional(v.string(), 'visible'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getMembersIdMemberCardsFilterHandler = defineHandler({
  param: v.object({ idMember: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const postMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersCustomBoardBackgroundsSchema,
})

export const getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersCustomBoardBackgroundsSchema,
})

export const deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: v.object({ idMember: v.string(), idBoardBackground: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberCustomEmojiHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const postMembersIdMemberCustomEmojiHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersCustomEmojiSchema,
})

export const getMembersIdMemberCustomEmojiIdCustomEmojiHandler = defineHandler({
  param: v.object({ idMember: v.string(), idCustomEmoji: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getMembersIdMemberCustomStickersHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const postMembersIdMemberCustomStickersHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersCustomStickersSchema,
})

export const getMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: v.object({ idMember: v.string(), idCustomSticker: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const deleteMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: v.object({ idMember: v.string(), idCustomSticker: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberDeltasHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    tags: v.string(),
    ixLastUpdate: v.string(),
    key: v.string(),
    token: v.string(),
  }),
})

export const putMembersIdMemberFullNameHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersFullNameSchema,
})

export const putMembersIdMemberInitialsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersInitialsSchema,
})

export const getMembersIdMemberNotificationsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'all'),
    read_filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    page: v.optional(v.string(), '0'),
    before: v.optional(v.string()),
    since: v.optional(v.string()),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getMembersIdMemberNotificationsFilterHandler = defineHandler({
  param: v.object({ idMember: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postMembersIdMemberOneTimeMessagesDismissedHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersOneTimeMessagesDismissedSchema,
})

export const getMembersIdMemberOrganizationsHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    paid_account: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const getMembersIdMemberOrganizationsFilterHandler = defineHandler({
  param: v.object({ idMember: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getMembersIdMemberOrganizationsInvitedHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getMembersIdMemberOrganizationsInvitedFieldHandler = defineHandler({
  param: v.object({ idMember: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putMembersIdMemberPrefsColorBlindHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsColorBlindSchema,
})

export const putMembersIdMemberPrefsLocaleHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsLocaleSchema,
})

export const putMembersIdMemberPrefsMinutesBetweenSummariesHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsMinutesBetweenSummariesSchema,
})

export const getMembersIdMemberSavedSearchesHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postMembersIdMemberSavedSearchesHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSavedSearchesSchema,
})

export const getMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSavedSearchesSchema,
})

export const deleteMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchNameHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSavedSearchesNameSchema,
})

export const putMembersIdMemberSavedSearchesIdSavedSearchPosHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSavedSearchesPosSchema,
})

export const putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler = defineHandler({
  param: v.object({ idMember: v.string(), idSavedSearch: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersSavedSearchesQuerySchema,
})

export const getMembersIdMemberTokensHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const putMembersIdMemberUsernameHandler = defineHandler({
  param: v.object({ idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: MembersUsernameSchema,
})

export const getMembersIdMemberFieldHandler = defineHandler({
  param: v.object({ idMember: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({
    display: v.optional(v.string()),
    entities: v.optional(v.string()),
    fields: v.optional(v.string(), 'all'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    board: v.optional(v.string()),
    board_fields: v.optional(v.string(), 'name'),
    list: v.optional(v.string()),
    card: v.optional(v.string()),
    card_fields: v.optional(v.string(), 'name'),
    organization: v.optional(v.string()),
    organization_fields: v.optional(v.string(), 'displayName'),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putNotificationsIdNotificationHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: NotificationsSchema,
})

export const getNotificationsIdNotificationBoardHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationBoardFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationCardHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationCardFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationDisplayHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationEntitiesHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationListHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationListFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationMemberHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationMemberFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationMemberCreatorHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationMemberCreatorFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationOrganizationHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getNotificationsIdNotificationOrganizationFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putNotificationsIdNotificationUnreadHandler = defineHandler({
  param: v.object({ idNotification: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: NotificationsUnreadSchema,
})

export const getNotificationsIdNotificationFieldHandler = defineHandler({
  param: v.object({ idNotification: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postOrganizationsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsSchema,
})

export const getOrganizationsIdOrgHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_display: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    action_fields: v.optional(v.string(), 'all'),
    memberships: v.optional(v.string(), 'none'),
    memberships_member: v.optional(v.string()),
    memberships_member_fields: v.optional(v.string(), 'fullName and username'),
    members: v.optional(v.string(), 'none'),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username and confirmed'),
    member_activity: v.optional(v.string()),
    membersInvited: v.optional(v.string(), 'none'),
    membersInvited_fields: v.optional(v.string(), 'avatarHash, initials, fullName and username'),
    boards: v.optional(v.string(), 'none'),
    board_fields: v.optional(v.string(), 'all'),
    board_actions: v.optional(v.string()),
    board_actions_entities: v.optional(v.string()),
    board_actions_display: v.optional(v.string()),
    board_actions_format: v.optional(v.string(), 'list'),
    board_actions_since: v.optional(v.string()),
    board_actions_limit: v.optional(v.string(), '50'),
    board_action_fields: v.optional(v.string(), 'all'),
    board_lists: v.optional(v.string(), 'none'),
    paid_account: v.optional(v.string()),
    fields: v.optional(
      v.string(),
      'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
    ),
    key: v.string(),
    token: v.string(),
  }),
})

export const putOrganizationsIdOrgHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsSchema,
})

export const deleteOrganizationsIdOrgHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgActionsHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    entities: v.optional(v.string()),
    display: v.optional(v.string()),
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.optional(v.string(), '50'),
    format: v.optional(v.string(), 'list'),
    since: v.optional(v.string()),
    before: v.optional(v.string()),
    page: v.optional(v.string(), '0'),
    idModels: v.optional(v.string()),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    memberCreator: v.optional(v.string()),
    memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getOrganizationsIdOrgBoardsHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    actions: v.optional(v.string()),
    actions_entities: v.optional(v.string()),
    actions_limit: v.optional(v.string(), '50'),
    actions_format: v.optional(v.string(), 'list'),
    actions_since: v.optional(v.string()),
    action_fields: v.optional(v.string(), 'all'),
    memberships: v.optional(v.string(), 'none'),
    organization: v.optional(v.string()),
    organization_fields: v.optional(v.string(), 'name and displayName'),
    lists: v.optional(v.string(), 'none'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getOrganizationsIdOrgBoardsFilterHandler = defineHandler({
  param: v.object({ idOrg: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgDeltasHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    tags: v.string(),
    ixLastUpdate: v.string(),
    key: v.string(),
    token: v.string(),
  }),
})

export const putOrganizationsIdOrgDescHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsDescSchema,
})

export const putOrganizationsIdOrgDisplayNameHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsDisplayNameSchema,
})

export const postOrganizationsIdOrgLogoHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsLogoSchema,
})

export const deleteOrganizationsIdOrgLogoHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgMembersHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'fullName and username'),
    activity: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const putOrganizationsIdOrgMembersHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsMembersSchema,
})

export const getOrganizationsIdOrgMembersFilterHandler = defineHandler({
  param: v.object({ idOrg: v.string(), filter: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsMembersSchema,
})

export const deleteOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const deleteOrganizationsIdOrgMembersIdMemberAllHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgMembersIdMemberCardsHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMember: v.string() }),
  query: v.object({
    actions: v.optional(v.string()),
    attachments: v.optional(v.string()),
    attachment_fields: v.optional(v.string(), 'all'),
    members: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
    checkItemStates: v.optional(v.string()),
    checklists: v.optional(v.string(), 'none'),
    board: v.optional(v.string()),
    board_fields: v.optional(
      v.string(),
      'name, desc, closed, idOrganization, pinned, url and prefs',
    ),
    list: v.optional(v.string()),
    list_fields: v.optional(v.string(), 'all'),
    filter: v.optional(v.string(), 'visible'),
    fields: v.optional(v.string(), 'all'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putOrganizationsIdOrgMembersIdMemberDeactivatedHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMember: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsMembersDeactivatedSchema,
})

export const getOrganizationsIdOrgMembersInvitedHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgMembersInvitedFieldHandler = defineHandler({
  param: v.object({ idOrg: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getOrganizationsIdOrgMembershipsHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({
    filter: v.optional(v.string(), 'all'),
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'fullName and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const getOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMembership: v.string() }),
  query: v.object({
    member: v.optional(v.string()),
    member_fields: v.optional(v.string(), 'fullName and username'),
    key: v.string(),
    token: v.string(),
  }),
})

export const putOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ idOrg: v.string(), idMembership: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsMembershipsSchema,
})

export const putOrganizationsIdOrgNameHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsNameSchema,
})

export const putOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsAssociatedDomainSchema,
})

export const deleteOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsExternalMembersDisabledHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsExternalMembersDisabledSchema,
})

export const putOrganizationsIdOrgPrefsGoogleAppsVersionHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsGoogleAppsVersionSchema,
})

export const putOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsOrgInviteRestrictSchema,
})

export const deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ value: v.string(), key: v.string(), token: v.string() }),
})

export const putOrganizationsIdOrgPrefsPermissionLevelHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: PrefsPermissionLevelSchema,
})

export const putOrganizationsIdOrgWebsiteHandler = defineHandler({
  param: v.object({ idOrg: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: OrganizationsWebsiteSchema,
})

export const getOrganizationsIdOrgFieldHandler = defineHandler({
  param: v.object({ idOrg: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.string(),
    idBoards: v.optional(v.string(), 'mine'),
    idOrganizations: v.string(),
    idCards: v.optional(v.string()),
    modelTypes: v.optional(v.string(), 'all'),
    board_fields: v.optional(v.string(), 'name and idOrganization'),
    boards_limit: v.optional(v.string(), '10'),
    card_fields: v.optional(v.string(), 'all'),
    cards_limit: v.optional(v.string(), '10'),
    cards_page: v.optional(v.string(), '0'),
    card_board: v.optional(v.string()),
    card_list: v.optional(v.string()),
    card_members: v.optional(v.string()),
    card_stickers: v.optional(v.string()),
    card_attachments: v.optional(v.string()),
    organization_fields: v.optional(v.string(), 'name and displayName'),
    organizations_limit: v.optional(v.string(), '10'),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username and confirmed'),
    members_limit: v.optional(v.string(), '10'),
    partial: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const getSearchMembersHandler = defineHandler({
  query: v.object({
    query: v.string(),
    limit: v.optional(v.string(), '8'),
    idBoard: v.optional(v.string()),
    idOrganization: v.optional(v.string()),
    onlyOrgMembers: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const postSessionsHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: SessionsSchema,
})

export const getSessionsSocketHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putSessionsIdSessionHandler = defineHandler({
  param: v.object({ idSession: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: SessionsSchema,
})

export const putSessionsIdSessionStatusHandler = defineHandler({
  param: v.object({ idSession: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: SessionsStatusSchema,
})

export const getTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({
    fields: v.optional(v.string(), 'all'),
    webhooks: v.optional(v.string()),
    key: v.string(),
    token: v.string(),
  }),
})

export const deleteTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getTokensTokenMemberHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
})

export const getTokensTokenMemberFieldHandler = defineHandler({
  param: v.object({ token: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putTokensTokenWebhooksHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: TokensWebhooksSchema,
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: TokensWebhooksSchema,
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ token: v.string(), idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ token: v.string(), idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getTokensTokenFieldHandler = defineHandler({
  param: v.object({ token: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const getTypesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const postWebhooksHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksSchema,
})

export const putWebhooksIndexHandler = defineHandler({
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksSchema,
})

export const getWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksSchema,
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})

export const putWebhooksIdWebhookActiveHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksActiveSchema,
})

export const putWebhooksIdWebhookCallbackURLHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksCallbackURLSchema,
})

export const putWebhooksIdWebhookDescriptionHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksDescriptionSchema,
})

export const putWebhooksIdWebhookIdModelHandler = defineHandler({
  param: v.object({ idWebhook: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
  json: WebhooksIdModelSchema,
})

export const getWebhooksIdWebhookFieldHandler = defineHandler({
  param: v.object({ idWebhook: v.string(), field: v.string() }),
  query: v.object({ key: v.string(), token: v.string() }),
})
