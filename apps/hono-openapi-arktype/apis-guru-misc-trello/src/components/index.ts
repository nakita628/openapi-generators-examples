import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'actions' })

export type Actions = typeof ActionsSchema.infer

export const ActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'actions_comments' })

export type ActionsComments = typeof ActionsCommentsSchema.infer

export const ActionsTextSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'actions_text' })

export type ActionsText = typeof ActionsTextSchema.infer

export const BoardsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'idBoardSource?': type('string').describe('The id of the board to copy into the new board'),
  'idOrganization?': type('string').describe(
    'The id or name of the organization to add the board to.',
  ),
  'keepFromSource?': type('string').describe('Components of the source board to copy.'),
  'labelNames/blue?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/green?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/orange?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/purple?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/red?': type('string').describe('a string with a length from 0 to 16384'),
  'labelNames/yellow?': type('string').describe('a string with a length from 0 to 16384'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'powerUps?': type('string').describe(
    'all or a comma-separated list of: calendar, cardAging, recap or voting',
  ),
  'prefs/background?': type('string').describe(
    'A standard background name, or the id of a custom background',
  ),
  'prefs/calendarFeedEnabled?': type('string').describe(' true or false'),
  'prefs/cardAging?': type('string').describe('One of: pirate or regular'),
  'prefs/cardCovers?': type('string').describe(' true or false'),
  'prefs/comments?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs/invitations?': type('string').describe('One of: admins or members'),
  'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
  'prefs/selfJoin?': type('string').describe(' true or false'),
  'prefs/voting?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
  'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
  'prefs_cardCovers?': type('string').describe(' true or false'),
  'prefs_comments?': type('string').describe('One of: disabled, members, observers, org or public'),
  'prefs_invitations?': type('string').describe('One of: admins or members'),
  'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
  'prefs_selfJoin?': type('string').describe(' true or false'),
  'prefs_voting?': type('string').describe('One of: disabled, members, observers, org or public'),
  'subscribed?': type('string').describe(' true or false'),
}).configure({ ref: 'boards' })

export type Boards = typeof BoardsSchema.infer

export const BoardsChecklistsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'boards_checklists' })

export type BoardsChecklists = typeof BoardsChecklistsSchema.infer

export const BoardsClosedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'boards_closed' })

export type BoardsClosed = typeof BoardsClosedSchema.infer

export const BoardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'boards_desc' })

export type BoardsDesc = typeof BoardsDescSchema.infer

export const BoardsIdOrganizationSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'boards_idOrganization' })

export type BoardsIdOrganization = typeof BoardsIdOrganizationSchema.infer

export const BoardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'boards_labels' })

export type BoardsLabels = typeof BoardsLabelsSchema.infer

export const BoardsListsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'boards_lists' })

export type BoardsLists = typeof BoardsListsSchema.infer

export const BoardsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
}).configure({ ref: 'boards_members' })

export type BoardsMembers = typeof BoardsMembersSchema.infer

export const BoardsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
}).configure({ ref: 'boards_memberships' })

export type BoardsMemberships = typeof BoardsMembershipsSchema.infer

export const BoardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'boards_name' })

export type BoardsName = typeof BoardsNameSchema.infer

export const BoardsPowerUpsSchema = type({
  'value?': type('string').describe('One of: calendar, cardAging, recap or voting'),
}).configure({ ref: 'boards_powerUps' })

export type BoardsPowerUps = typeof BoardsPowerUpsSchema.infer

export const BoardsSubscribedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'boards_subscribed' })

export type BoardsSubscribed = typeof BoardsSubscribedSchema.infer

export const CardsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'due?': type('string').describe('A date, or null'),
  'fileSource?': type('string').describe('A file'),
  'idAttachmentCover?': type('string').describe(
    'Id of the image attachment of this card to use as its cover, or null for no cover',
  ),
  'idBoard?': type('string').describe('id of the board the card should be moved to'),
  'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
  'idLabels?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'idList?': type('string').describe('id of the list that the card should be added to'),
  'idMembers?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'keepFromSource?': type('string').describe(
    'Properties of the card to copy over from the source.',
  ),
  'labels?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
  'name?': type('string').describe(
    'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
  ),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'subscribed?': type('string').describe(' true or false'),
  'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
}).configure({ ref: 'cards' })

export type Cards = typeof CardsSchema.infer

export const CardsActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'cards_actions_comments' })

export type CardsActionsComments = typeof CardsActionsCommentsSchema.infer

export const CardsAttachmentsSchema = type({
  'file?': type('string').describe('A file'),
  'mimeType?': type('string').describe('a string with a length from 0 to 256'),
  'name?': type('string').describe('a string with a length from 0 to 256'),
  'url?': type('string').describe('A URL starting with http:// or https:// or null'),
}).configure({ ref: 'cards_attachments' })

export type CardsAttachments = typeof CardsAttachmentsSchema.infer

export const CardsChecklistCheckItemSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'cards_checklist_checkItem' })

export type CardsChecklistCheckItem = typeof CardsChecklistCheckItemSchema.infer

export const CardsChecklistCheckItemNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'cards_checklist_checkItem_name' })

export type CardsChecklistCheckItemName = typeof CardsChecklistCheckItemNameSchema.infer

export const CardsChecklistCheckItemPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'cards_checklist_checkItem_pos' })

export type CardsChecklistCheckItemPos = typeof CardsChecklistCheckItemPosSchema.infer

export const CardsChecklistCheckItemStateSchema = type({
  'value?': type('string').describe('One of: complete, false, incomplete or true'),
}).configure({ ref: 'cards_checklist_checkItem_state' })

export type CardsChecklistCheckItemState = typeof CardsChecklistCheckItemStateSchema.infer

export const CardsChecklistIdChecklistCurrentCheckItemSchema = type({
  'idChecklist?': type('string').describe('An id, or null'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'state?': type('string').describe('One of: complete, false, incomplete or true'),
}).configure({ ref: 'cards_checklist_idChecklistCurrent_checkItem' })

export type CardsChecklistIdChecklistCurrentCheckItem =
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema.infer

export const CardsChecklistsSchema = type({
  'idChecklistSource?': type('string').describe(
    'The id of the source checklist to copy into a new checklist.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'value?': type('string').describe(
    'The id of the checklist to add to the card, or null to create a new one.',
  ),
}).configure({ ref: 'cards_checklists' })

export type CardsChecklists = typeof CardsChecklistsSchema.infer

export const CardsClosedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'cards_closed' })

export type CardsClosed = typeof CardsClosedSchema.infer

export const CardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'cards_desc' })

export type CardsDesc = typeof CardsDescSchema.infer

export const CardsDueSchema = type({
  'value?': type('string').describe('A date, or null'),
}).configure({ ref: 'cards_due' })

export type CardsDue = typeof CardsDueSchema.infer

export const CardsIdAttachmentCoverSchema = type({
  'value?': type('string').describe(
    'Id of the image attachment of this card to use as its cover, or null for no cover',
  ),
}).configure({ ref: 'cards_idAttachmentCover' })

export type CardsIdAttachmentCover = typeof CardsIdAttachmentCoverSchema.infer

export const CardsIdBoardSchema = type({
  'idList?': type('string').describe(
    'id of the list that the card should be moved to on the new board',
  ),
  'value?': type('string').describe('id of the board the card should be moved to'),
}).configure({ ref: 'cards_idBoard' })

export type CardsIdBoard = typeof CardsIdBoardSchema.infer

export const CardsIdLabelsSchema = type({
  'value?': type('string').describe('The id of the label to add'),
}).configure({ ref: 'cards_idLabels' })

export type CardsIdLabels = typeof CardsIdLabelsSchema.infer

export const CardsIdListSchema = type({
  'value?': type('string').describe('id of the list the card should be moved to'),
}).configure({ ref: 'cards_idList' })

export type CardsIdList = typeof CardsIdListSchema.infer

export const CardsIdMembersSchema = type({
  'value?': type('string').describe('The id of the member to add to the card'),
}).configure({ ref: 'cards_idMembers' })

export type CardsIdMembers = typeof CardsIdMembersSchema.infer

export const CardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'value?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
}).configure({ ref: 'cards_labels' })

export type CardsLabels = typeof CardsLabelsSchema.infer

export const CardsMembersVotedSchema = type({
  'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
}).configure({ ref: 'cards_membersVoted' })

export type CardsMembersVoted = typeof CardsMembersVotedSchema.infer

export const CardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'cards_name' })

export type CardsName = typeof CardsNameSchema.infer

export const CardsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'cards_pos' })

export type CardsPos = typeof CardsPosSchema.infer

export const CardsStickersSchema = type({
  'image?': type('string').describe('a string with a length from 0 to 16384'),
  'left?': type('string').describe('undefined'),
  'rotate?': type('string').describe('undefined'),
  'top?': type('string').describe('undefined'),
  'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
}).configure({ ref: 'cards_stickers' })

export type CardsStickers = typeof CardsStickersSchema.infer

export const CardsSubscribedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'cards_subscribed' })

export type CardsSubscribed = typeof CardsSubscribedSchema.infer

export const ChecklistsSchema = type({
  'idBoard?': type('string').describe('id of the board that the checklist should be added to'),
  'idCard?': type('string').describe('id of the card that the checklist should be added to'),
  'idChecklistSource?': type('string').describe(
    'The id of the source checklist to copy into a new checklist.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'checklists' })

export type Checklists = typeof ChecklistsSchema.infer

export const ChecklistsCheckItemsSchema = type({
  'checked?': type('string').describe(' true or false'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'checklists_checkItems' })

export type ChecklistsCheckItems = typeof ChecklistsCheckItemsSchema.infer

export const ChecklistsIdCardSchema = type({
  'value?': type('string').describe('The id of the card that the checklist is on'),
}).configure({ ref: 'checklists_idCard' })

export type ChecklistsIdCard = typeof ChecklistsIdCardSchema.infer

export const ChecklistsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'checklists_name' })

export type ChecklistsName = typeof ChecklistsNameSchema.infer

export const ChecklistsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'checklists_pos' })

export type ChecklistsPos = typeof ChecklistsPosSchema.infer

export const LabelNamesBlueSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_blue' })

export type LabelNamesBlue = typeof LabelNamesBlueSchema.infer

export const LabelNamesGreenSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_green' })

export type LabelNamesGreen = typeof LabelNamesGreenSchema.infer

export const LabelNamesOrangeSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_orange' })

export type LabelNamesOrange = typeof LabelNamesOrangeSchema.infer

export const LabelNamesPurpleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_purple' })

export type LabelNamesPurple = typeof LabelNamesPurpleSchema.infer

export const LabelNamesRedSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_red' })

export type LabelNamesRed = typeof LabelNamesRedSchema.infer

export const LabelNamesYellowSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labelNames_yellow' })

export type LabelNamesYellow = typeof LabelNamesYellowSchema.infer

export const LabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'idBoard?': type('string').describe('An id'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labels' })

export type Labels = typeof LabelsSchema.infer

export const LabelsColorSchema = type({
  'value?': type('string').describe('A valid label color or null'),
}).configure({ ref: 'labels_color' })

export type LabelsColor = typeof LabelsColorSchema.infer

export const LabelsNameSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'labels_name' })

export type LabelsName = typeof LabelsNameSchema.infer

export const ListsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'idBoard?': type('string').describe('id of the board that the list should be added to'),
  'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'subscribed?': type('string').describe(' true or false'),
}).configure({ ref: 'lists' })

export type Lists = typeof ListsSchema.infer

export const ListsCardsSchema = type({
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'due?': type('string').describe('A date, or null'),
  'idMembers?': type('string').describe(
    'A comma-separated list of objectIds, 24-character hex strings',
  ),
  'labels?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'lists_cards' })

export type ListsCards = typeof ListsCardsSchema.infer

export const ListsClosedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'lists_closed' })

export type ListsClosed = typeof ListsClosedSchema.infer

export const ListsIdBoardSchema = type({
  'pos?': type('string').describe('position of the list on the new board'),
  'value?': type('string').describe('id of the board the list should be moved to'),
}).configure({ ref: 'lists_idBoard' })

export type ListsIdBoard = typeof ListsIdBoardSchema.infer

export const ListsMoveAllCardsSchema = type({
  'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
}).configure({ ref: 'lists_moveAllCards' })

export type ListsMoveAllCards = typeof ListsMoveAllCardsSchema.infer

export const ListsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'lists_name' })

export type ListsName = typeof ListsNameSchema.infer

export const ListsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'lists_pos' })

export type ListsPos = typeof ListsPosSchema.infer

export const ListsSubscribedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'lists_subscribed' })

export type ListsSubscribed = typeof ListsSubscribedSchema.infer

export const MembersSchema = type({
  'avatarSource?': type('string').describe('One of: gravatar, none or upload'),
  'bio?': type('string').describe('a string with a length from 0 to 16384'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'initials?': type('string').describe(
    'A string with a length from 1 to 4.  Cannot begin or end with a space',
  ),
  'prefs/colorBlind?': type('string').describe(' true or false'),
  'prefs/locale?': type('string').describe('a string with a length from 0 to 255'),
  'prefs/minutesBetweenSummaries?': type('string').describe('-1 (disabled), 1 or 60'),
  'username?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
}).configure({ ref: 'members' })

export type Members = typeof MembersSchema.infer

export const MembersAvatarSchema = type({ 'file?': type('string').describe('A file') }).configure({
  ref: 'members_avatar',
})

export type MembersAvatar = typeof MembersAvatarSchema.infer

export const MembersAvatarSourceSchema = type({
  'value?': type('string').describe('One of: gravatar, none or upload'),
}).configure({ ref: 'members_avatarSource' })

export type MembersAvatarSource = typeof MembersAvatarSourceSchema.infer

export const MembersBioSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'members_bio' })

export type MembersBio = typeof MembersBioSchema.infer

export const MembersBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
}).configure({ ref: 'members_boardBackgrounds' })

export type MembersBoardBackgrounds = typeof MembersBoardBackgroundsSchema.infer

export const MembersBoardStarsSchema = type({
  'idBoard?': type('string').describe('The id of the board to star'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'members_boardStars' })

export type MembersBoardStars = typeof MembersBoardStarsSchema.infer

export const MembersBoardStarsIdBoardSchema = type({
  'value?': type('string').describe('An id'),
}).configure({ ref: 'members_boardStars_idBoard' })

export type MembersBoardStarsIdBoard = typeof MembersBoardStarsIdBoardSchema.infer

export const MembersBoardStarsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'members_boardStars_pos' })

export type MembersBoardStarsPos = typeof MembersBoardStarsPosSchema.infer

export const MembersCustomBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
}).configure({ ref: 'members_customBoardBackgrounds' })

export type MembersCustomBoardBackgrounds = typeof MembersCustomBoardBackgroundsSchema.infer

export const MembersCustomEmojiSchema = type({
  'file?': type('string').describe('A file'),
  'name?': type('string').describe('a string with a length from 2 to 64'),
}).configure({ ref: 'members_customEmoji' })

export type MembersCustomEmoji = typeof MembersCustomEmojiSchema.infer

export const MembersCustomStickersSchema = type({
  'file?': type('string').describe('A file'),
}).configure({ ref: 'members_customStickers' })

export type MembersCustomStickers = typeof MembersCustomStickersSchema.infer

export const MembersFullNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
}).configure({ ref: 'members_fullName' })

export type MembersFullName = typeof MembersFullNameSchema.infer

export const MembersInitialsSchema = type({
  'value?': type('string').describe(
    'A string with a length from 1 to 4.  Cannot begin or end with a space',
  ),
}).configure({ ref: 'members_initials' })

export type MembersInitials = typeof MembersInitialsSchema.infer

export const MembersOneTimeMessagesDismissedSchema = type({
  'value?': type('string').describe('Type of message dismissed'),
}).configure({ ref: 'members_oneTimeMessagesDismissed' })

export type MembersOneTimeMessagesDismissed = typeof MembersOneTimeMessagesDismissedSchema.infer

export const MembersSavedSearchesSchema = type({
  'name?': type('string').describe('A non-empty string with at least one non-space character'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'query?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'members_savedSearches' })

export type MembersSavedSearches = typeof MembersSavedSearchesSchema.infer

export const MembersSavedSearchesNameSchema = type({
  'value?': type('string').describe('A non-empty string with at least one non-space character'),
}).configure({ ref: 'members_savedSearches_name' })

export type MembersSavedSearchesName = typeof MembersSavedSearchesNameSchema.infer

export const MembersSavedSearchesPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
}).configure({ ref: 'members_savedSearches_pos' })

export type MembersSavedSearchesPos = typeof MembersSavedSearchesPosSchema.infer

export const MembersSavedSearchesQuerySchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
}).configure({ ref: 'members_savedSearches_query' })

export type MembersSavedSearchesQuery = typeof MembersSavedSearchesQuerySchema.infer

export const MembersUsernameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
}).configure({ ref: 'members_username' })

export type MembersUsername = typeof MembersUsernameSchema.infer

export const MyPrefsEmailPositionSchema = type({
  'value?': type('string').describe('One of: bottom or top'),
}).configure({ ref: 'myPrefs_emailPosition' })

export type MyPrefsEmailPosition = typeof MyPrefsEmailPositionSchema.infer

export const MyPrefsIdEmailListSchema = type({
  'value?': type('string').describe('An id'),
}).configure({ ref: 'myPrefs_idEmailList' })

export type MyPrefsIdEmailList = typeof MyPrefsIdEmailListSchema.infer

export const MyPrefsShowListGuideSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'myPrefs_showListGuide' })

export type MyPrefsShowListGuide = typeof MyPrefsShowListGuideSchema.infer

export const MyPrefsShowSidebarSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'myPrefs_showSidebar' })

export type MyPrefsShowSidebar = typeof MyPrefsShowSidebarSchema.infer

export const MyPrefsShowSidebarActivitySchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'myPrefs_showSidebarActivity' })

export type MyPrefsShowSidebarActivity = typeof MyPrefsShowSidebarActivitySchema.infer

export const MyPrefsShowSidebarBoardActionsSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'myPrefs_showSidebarBoardActions' })

export type MyPrefsShowSidebarBoardActions = typeof MyPrefsShowSidebarBoardActionsSchema.infer

export const MyPrefsShowSidebarMembersSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'myPrefs_showSidebarMembers' })

export type MyPrefsShowSidebarMembers = typeof MyPrefsShowSidebarMembersSchema.infer

export const NotificationsSchema = type({
  'unread?': type('string').describe(' true or false'),
}).configure({ ref: 'notifications' })

export type Notifications = typeof NotificationsSchema.infer

export const NotificationsUnreadSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'notifications_unread' })

export type NotificationsUnread = typeof NotificationsUnreadSchema.infer

export const OrganizationsSchema = type({
  'desc?': type('string').describe('a string with a length from 0 to 16384'),
  'displayName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'prefs/associatedDomain?': type('string').describe('The google apps domain to link this org to.'),
  'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
  'prefs/boardVisibilityRestrict/private?': type('string').describe('One of: admin, none or org'),
  'prefs/boardVisibilityRestrict/public?': type('string').describe('One of: admin, none or org'),
  'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
  'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
  'prefs/orgInviteRestrict?': type('string').describe(
    'An email address with optional expansion tokens',
  ),
  'prefs/permissionLevel?': type('string').describe('One of: private or public'),
  'website?': type('string').describe('A URL starting with http:// or https:// or null'),
}).configure({ ref: 'organizations' })

export type Organizations = typeof OrganizationsSchema.infer

export const OrganizationsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'organizations_desc' })

export type OrganizationsDesc = typeof OrganizationsDescSchema.infer

export const OrganizationsDisplayNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
}).configure({ ref: 'organizations_displayName' })

export type OrganizationsDisplayName = typeof OrganizationsDisplayNameSchema.infer

export const OrganizationsLogoSchema = type({
  'file?': type('string').describe('A file'),
}).configure({ ref: 'organizations_logo' })

export type OrganizationsLogo = typeof OrganizationsLogoSchema.infer

export const OrganizationsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
}).configure({ ref: 'organizations_members' })

export type OrganizationsMembers = typeof OrganizationsMembersSchema.infer

export const OrganizationsMembersDeactivatedSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'organizations_members_deactivated' })

export type OrganizationsMembersDeactivated = typeof OrganizationsMembersDeactivatedSchema.infer

export const OrganizationsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
}).configure({ ref: 'organizations_memberships' })

export type OrganizationsMemberships = typeof OrganizationsMembershipsSchema.infer

export const OrganizationsNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
}).configure({ ref: 'organizations_name' })

export type OrganizationsName = typeof OrganizationsNameSchema.infer

export const OrganizationsWebsiteSchema = type({
  'value?': type('string').describe('A URL starting with http:// or https:// or null'),
}).configure({ ref: 'organizations_website' })

export type OrganizationsWebsite = typeof OrganizationsWebsiteSchema.infer

export const PrefsAssociatedDomainSchema = type({
  'value?': type('string').describe('The google apps domain to link this org to.'),
}).configure({ ref: 'prefs_associatedDomain' })

export type PrefsAssociatedDomain = typeof PrefsAssociatedDomainSchema.infer

export const PrefsBackgroundSchema = type({
  'value?': type('string').describe('A standard background name, or the id of a custom background'),
}).configure({ ref: 'prefs_background' })

export type PrefsBackground = typeof PrefsBackgroundSchema.infer

export const PrefsBoardVisibilityRestrictSchema = type({
  'value?': type('string').describe('One of: admin, none or org'),
}).configure({ ref: 'prefs_boardVisibilityRestrict' })

export type PrefsBoardVisibilityRestrict = typeof PrefsBoardVisibilityRestrictSchema.infer

export const PrefsCalendarFeedEnabledSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'prefs_calendarFeedEnabled' })

export type PrefsCalendarFeedEnabled = typeof PrefsCalendarFeedEnabledSchema.infer

export const PrefsCardAgingSchema = type({
  'value?': type('string').describe('One of: pirate or regular'),
}).configure({ ref: 'prefs_cardAging' })

export type PrefsCardAging = typeof PrefsCardAgingSchema.infer

export const PrefsCardCoversSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'prefs_cardCovers' })

export type PrefsCardCovers = typeof PrefsCardCoversSchema.infer

export const PrefsColorBlindSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'prefs_colorBlind' })

export type PrefsColorBlind = typeof PrefsColorBlindSchema.infer

export const PrefsCommentsSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
}).configure({ ref: 'prefs_comments' })

export type PrefsComments = typeof PrefsCommentsSchema.infer

export const PrefsExternalMembersDisabledSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'prefs_externalMembersDisabled' })

export type PrefsExternalMembersDisabled = typeof PrefsExternalMembersDisabledSchema.infer

export const PrefsGoogleAppsVersionSchema = type({
  'value?': type('string').describe('a number from 1 to 2'),
}).configure({ ref: 'prefs_googleAppsVersion' })

export type PrefsGoogleAppsVersion = typeof PrefsGoogleAppsVersionSchema.infer

export const PrefsInvitationsSchema = type({
  'value?': type('string').describe('One of: admins or members'),
}).configure({ ref: 'prefs_invitations' })

export type PrefsInvitations = typeof PrefsInvitationsSchema.infer

export const PrefsLocaleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 255'),
}).configure({ ref: 'prefs_locale' })

export type PrefsLocale = typeof PrefsLocaleSchema.infer

export const PrefsMinutesBetweenSummariesSchema = type({
  'value?': type('string').describe('-1 (disabled), 1 or 60'),
}).configure({ ref: 'prefs_minutesBetweenSummaries' })

export type PrefsMinutesBetweenSummaries = typeof PrefsMinutesBetweenSummariesSchema.infer

export const PrefsOrgInviteRestrictSchema = type({
  'value?': type('string').describe('An email address with optional expansion tokens'),
}).configure({ ref: 'prefs_orgInviteRestrict' })

export type PrefsOrgInviteRestrict = typeof PrefsOrgInviteRestrictSchema.infer

export const PrefsPermissionLevelSchema = type({
  'value?': type('string').describe('One of: private or public'),
}).configure({ ref: 'prefs_permissionLevel' })

export type PrefsPermissionLevel = typeof PrefsPermissionLevelSchema.infer

export const PrefsSelfJoinSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'prefs_selfJoin' })

export type PrefsSelfJoin = typeof PrefsSelfJoinSchema.infer

export const PrefsVotingSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
}).configure({ ref: 'prefs_voting' })

export type PrefsVoting = typeof PrefsVotingSchema.infer

export const SessionsSchema = type({
  'idBoard?': type('string').describe(
    'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
  ),
  'status?': type('string').describe('One of: active, disconnected or idle'),
}).configure({ ref: 'sessions' })

export type Sessions = typeof SessionsSchema.infer

export const SessionsStatusSchema = type({
  'value?': type('string').describe('One of: active, disconnected or idle'),
}).configure({ ref: 'sessions_status' })

export type SessionsStatus = typeof SessionsStatusSchema.infer

export const TokensWebhooksSchema = type({
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model to be monitored'),
}).configure({ ref: 'tokens_webhooks' })

export type TokensWebhooks = typeof TokensWebhooksSchema.infer

export const WebhooksSchema = type({
  'active?': type('string').describe(' true or false'),
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model that should be hooked'),
}).configure({ ref: 'webhooks' })

export type Webhooks = typeof WebhooksSchema.infer

export const WebhooksActiveSchema = type({
  'value?': type('string').describe(' true or false'),
}).configure({ ref: 'webhooks_active' })

export type WebhooksActive = typeof WebhooksActiveSchema.infer

export const WebhooksCallbackURLSchema = type({
  'value?': type('string').describe('A valid URL that is reachable with a HEAD request'),
}).configure({ ref: 'webhooks_callbackURL' })

export type WebhooksCallbackURL = typeof WebhooksCallbackURLSchema.infer

export const WebhooksDescriptionSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
}).configure({ ref: 'webhooks_description' })

export type WebhooksDescription = typeof WebhooksDescriptionSchema.infer

export const WebhooksIdModelSchema = type({
  'value?': type('string').describe('id of the model to be monitored'),
}).configure({ ref: 'webhooks_idModel' })

export type WebhooksIdModel = typeof WebhooksIdModelSchema.infer

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
export const ApiTokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const BoardsMembersRequestBody = {
  content: { 'application/json': { schema: resolver(BoardsMembersSchema) } },
  description: 'Attributes of "Boards Members" to be updated.',
  required: true,
}
export const OrganizationsMembersRequestBody = {
  content: { 'application/json': { schema: resolver(OrganizationsMembersSchema) } },
  description: 'Attributes of "Organizations Members" to be updated.',
  required: true,
}
export const PrefsBoardVisibilityRestrictRequestBody = {
  content: { 'application/json': { schema: resolver(PrefsBoardVisibilityRestrictSchema) } },
  description: 'Attributes of "Prefs Board Visibility Restrict" to be updated.',
  required: true,
}
export const PrefsPermissionLevelRequestBody = {
  content: { 'application/json': { schema: resolver(PrefsPermissionLevelSchema) } },
  description: 'Attributes of "Prefs Permission Level" to be updated.',
  required: true,
}
export const WebhooksRequestBody = {
  content: { 'application/json': { schema: resolver(WebhooksSchema) } },
  description: 'Attributes of "Webhooks" to be updated.',
  required: true,
}
