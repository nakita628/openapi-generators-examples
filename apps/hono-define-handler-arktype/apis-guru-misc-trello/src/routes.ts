import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type Actions = typeof ActionsSchema.infer

export const ActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ActionsComments = typeof ActionsCommentsSchema.infer

export const ActionsTextSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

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
})

export type Boards = typeof BoardsSchema.infer

export const BoardsChecklistsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
})

export type BoardsChecklists = typeof BoardsChecklistsSchema.infer

export const BoardsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type BoardsClosed = typeof BoardsClosedSchema.infer

export const BoardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsDesc = typeof BoardsDescSchema.infer

export const BoardsIdOrganizationSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsIdOrganization = typeof BoardsIdOrganizationSchema.infer

export const BoardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
})

export type BoardsLabels = typeof BoardsLabelsSchema.infer

export const BoardsListsSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type BoardsLists = typeof BoardsListsSchema.infer

export const BoardsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type BoardsMembers = typeof BoardsMembersSchema.infer

export const BoardsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type BoardsMemberships = typeof BoardsMembershipsSchema.infer

export const BoardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type BoardsName = typeof BoardsNameSchema.infer

export const BoardsPowerUpsSchema = type({
  'value?': type('string').describe('One of: calendar, cardAging, recap or voting'),
})

export type BoardsPowerUps = typeof BoardsPowerUpsSchema.infer

export const BoardsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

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
})

export type Cards = typeof CardsSchema.infer

export const CardsActionsCommentsSchema = type({
  'text?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsActionsComments = typeof CardsActionsCommentsSchema.infer

export const CardsAttachmentsSchema = type({
  'file?': type('string').describe('A file'),
  'mimeType?': type('string').describe('a string with a length from 0 to 256'),
  'name?': type('string').describe('a string with a length from 0 to 256'),
  'url?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type CardsAttachments = typeof CardsAttachmentsSchema.infer

export const CardsChecklistCheckItemSchema = type({
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsChecklistCheckItem = typeof CardsChecklistCheckItemSchema.infer

export const CardsChecklistCheckItemNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsChecklistCheckItemName = typeof CardsChecklistCheckItemNameSchema.infer

export const CardsChecklistCheckItemPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsChecklistCheckItemPos = typeof CardsChecklistCheckItemPosSchema.infer

export const CardsChecklistCheckItemStateSchema = type({
  'value?': type('string').describe('One of: complete, false, incomplete or true'),
})

export type CardsChecklistCheckItemState = typeof CardsChecklistCheckItemStateSchema.infer

export const CardsChecklistIdChecklistCurrentCheckItemSchema = type({
  'idChecklist?': type('string').describe('An id, or null'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'state?': type('string').describe('One of: complete, false, incomplete or true'),
})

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
})

export type CardsChecklists = typeof CardsChecklistsSchema.infer

export const CardsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type CardsClosed = typeof CardsClosedSchema.infer

export const CardsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type CardsDesc = typeof CardsDescSchema.infer

export const CardsDueSchema = type({ 'value?': type('string').describe('A date, or null') })

export type CardsDue = typeof CardsDueSchema.infer

export const CardsIdAttachmentCoverSchema = type({
  'value?': type('string').describe(
    'Id of the image attachment of this card to use as its cover, or null for no cover',
  ),
})

export type CardsIdAttachmentCover = typeof CardsIdAttachmentCoverSchema.infer

export const CardsIdBoardSchema = type({
  'idList?': type('string').describe(
    'id of the list that the card should be moved to on the new board',
  ),
  'value?': type('string').describe('id of the board the card should be moved to'),
})

export type CardsIdBoard = typeof CardsIdBoardSchema.infer

export const CardsIdLabelsSchema = type({
  'value?': type('string').describe('The id of the label to add'),
})

export type CardsIdLabels = typeof CardsIdLabelsSchema.infer

export const CardsIdListSchema = type({
  'value?': type('string').describe('id of the list the card should be moved to'),
})

export type CardsIdList = typeof CardsIdListSchema.infer

export const CardsIdMembersSchema = type({
  'value?': type('string').describe('The id of the member to add to the card'),
})

export type CardsIdMembers = typeof CardsIdMembersSchema.infer

export const CardsLabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'value?': type('string').describe(
    'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
  ),
})

export type CardsLabels = typeof CardsLabelsSchema.infer

export const CardsMembersVotedSchema = type({
  'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
})

export type CardsMembersVoted = typeof CardsMembersVotedSchema.infer

export const CardsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type CardsName = typeof CardsNameSchema.infer

export const CardsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type CardsPos = typeof CardsPosSchema.infer

export const CardsStickersSchema = type({
  'image?': type('string').describe('a string with a length from 0 to 16384'),
  'left?': type('string').describe('undefined'),
  'rotate?': type('string').describe('undefined'),
  'top?': type('string').describe('undefined'),
  'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
})

export type CardsStickers = typeof CardsStickersSchema.infer

export const CardsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

export type CardsSubscribed = typeof CardsSubscribedSchema.infer

export const ChecklistsSchema = type({
  'idBoard?': type('string').describe('id of the board that the checklist should be added to'),
  'idCard?': type('string').describe('id of the card that the checklist should be added to'),
  'idChecklistSource?': type('string').describe(
    'The id of the source checklist to copy into a new checklist.',
  ),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type Checklists = typeof ChecklistsSchema.infer

export const ChecklistsCheckItemsSchema = type({
  'checked?': type('string').describe(' true or false'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ChecklistsCheckItems = typeof ChecklistsCheckItemsSchema.infer

export const ChecklistsIdCardSchema = type({
  'value?': type('string').describe('The id of the card that the checklist is on'),
})

export type ChecklistsIdCard = typeof ChecklistsIdCardSchema.infer

export const ChecklistsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ChecklistsName = typeof ChecklistsNameSchema.infer

export const ChecklistsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ChecklistsPos = typeof ChecklistsPosSchema.infer

export const LabelNamesBlueSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesBlue = typeof LabelNamesBlueSchema.infer

export const LabelNamesGreenSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesGreen = typeof LabelNamesGreenSchema.infer

export const LabelNamesOrangeSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesOrange = typeof LabelNamesOrangeSchema.infer

export const LabelNamesPurpleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesPurple = typeof LabelNamesPurpleSchema.infer

export const LabelNamesRedSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesRed = typeof LabelNamesRedSchema.infer

export const LabelNamesYellowSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelNamesYellow = typeof LabelNamesYellowSchema.infer

export const LabelsSchema = type({
  'color?': type('string').describe('A valid label color or null'),
  'idBoard?': type('string').describe('An id'),
  'name?': type('string').describe('a string with a length from 0 to 16384'),
})

export type Labels = typeof LabelsSchema.infer

export const LabelsColorSchema = type({
  'value?': type('string').describe('A valid label color or null'),
})

export type LabelsColor = typeof LabelsColorSchema.infer

export const LabelsNameSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type LabelsName = typeof LabelsNameSchema.infer

export const ListsSchema = type({
  'closed?': type('string').describe(' true or false'),
  'idBoard?': type('string').describe('id of the board that the list should be added to'),
  'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
  'name?': type('string').describe('a string with a length from 1 to 16384'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'subscribed?': type('string').describe(' true or false'),
})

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
})

export type ListsCards = typeof ListsCardsSchema.infer

export const ListsClosedSchema = type({ 'value?': type('string').describe(' true or false') })

export type ListsClosed = typeof ListsClosedSchema.infer

export const ListsIdBoardSchema = type({
  'pos?': type('string').describe('position of the list on the new board'),
  'value?': type('string').describe('id of the board the list should be moved to'),
})

export type ListsIdBoard = typeof ListsIdBoardSchema.infer

export const ListsMoveAllCardsSchema = type({
  'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
})

export type ListsMoveAllCards = typeof ListsMoveAllCardsSchema.infer

export const ListsNameSchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type ListsName = typeof ListsNameSchema.infer

export const ListsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type ListsPos = typeof ListsPosSchema.infer

export const ListsSubscribedSchema = type({ 'value?': type('string').describe(' true or false') })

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
})

export type Members = typeof MembersSchema.infer

export const MembersAvatarSchema = type({ 'file?': type('string').describe('A file') })

export type MembersAvatar = typeof MembersAvatarSchema.infer

export const MembersAvatarSourceSchema = type({
  'value?': type('string').describe('One of: gravatar, none or upload'),
})

export type MembersAvatarSource = typeof MembersAvatarSourceSchema.infer

export const MembersBioSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type MembersBio = typeof MembersBioSchema.infer

export const MembersBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
})

export type MembersBoardBackgrounds = typeof MembersBoardBackgroundsSchema.infer

export const MembersBoardStarsSchema = type({
  'idBoard?': type('string').describe('The id of the board to star'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersBoardStars = typeof MembersBoardStarsSchema.infer

export const MembersBoardStarsIdBoardSchema = type({ 'value?': type('string').describe('An id') })

export type MembersBoardStarsIdBoard = typeof MembersBoardStarsIdBoardSchema.infer

export const MembersBoardStarsPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersBoardStarsPos = typeof MembersBoardStarsPosSchema.infer

export const MembersCustomBoardBackgroundsSchema = type({
  'brightness?': type('string').describe('One of: dark, light or unknown'),
  'file?': type('string').describe('A file'),
  'tile?': type('string').describe(' true or false'),
})

export type MembersCustomBoardBackgrounds = typeof MembersCustomBoardBackgroundsSchema.infer

export const MembersCustomEmojiSchema = type({
  'file?': type('string').describe('A file'),
  'name?': type('string').describe('a string with a length from 2 to 64'),
})

export type MembersCustomEmoji = typeof MembersCustomEmojiSchema.infer

export const MembersCustomStickersSchema = type({ 'file?': type('string').describe('A file') })

export type MembersCustomStickers = typeof MembersCustomStickersSchema.infer

export const MembersFullNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
})

export type MembersFullName = typeof MembersFullNameSchema.infer

export const MembersInitialsSchema = type({
  'value?': type('string').describe(
    'A string with a length from 1 to 4.  Cannot begin or end with a space',
  ),
})

export type MembersInitials = typeof MembersInitialsSchema.infer

export const MembersOneTimeMessagesDismissedSchema = type({
  'value?': type('string').describe('Type of message dismissed'),
})

export type MembersOneTimeMessagesDismissed = typeof MembersOneTimeMessagesDismissedSchema.infer

export const MembersSavedSearchesSchema = type({
  'name?': type('string').describe('A non-empty string with at least one non-space character'),
  'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
  'query?': type('string').describe('a string with a length from 1 to 16384'),
})

export type MembersSavedSearches = typeof MembersSavedSearchesSchema.infer

export const MembersSavedSearchesNameSchema = type({
  'value?': type('string').describe('A non-empty string with at least one non-space character'),
})

export type MembersSavedSearchesName = typeof MembersSavedSearchesNameSchema.infer

export const MembersSavedSearchesPosSchema = type({
  'value?': type('string').describe('A position. top , bottom , or a positive number.'),
})

export type MembersSavedSearchesPos = typeof MembersSavedSearchesPosSchema.infer

export const MembersSavedSearchesQuerySchema = type({
  'value?': type('string').describe('a string with a length from 1 to 16384'),
})

export type MembersSavedSearchesQuery = typeof MembersSavedSearchesQuerySchema.infer

export const MembersUsernameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
})

export type MembersUsername = typeof MembersUsernameSchema.infer

export const MyPrefsEmailPositionSchema = type({
  'value?': type('string').describe('One of: bottom or top'),
})

export type MyPrefsEmailPosition = typeof MyPrefsEmailPositionSchema.infer

export const MyPrefsIdEmailListSchema = type({ 'value?': type('string').describe('An id') })

export type MyPrefsIdEmailList = typeof MyPrefsIdEmailListSchema.infer

export const MyPrefsShowListGuideSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowListGuide = typeof MyPrefsShowListGuideSchema.infer

export const MyPrefsShowSidebarSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebar = typeof MyPrefsShowSidebarSchema.infer

export const MyPrefsShowSidebarActivitySchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarActivity = typeof MyPrefsShowSidebarActivitySchema.infer

export const MyPrefsShowSidebarBoardActionsSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarBoardActions = typeof MyPrefsShowSidebarBoardActionsSchema.infer

export const MyPrefsShowSidebarMembersSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type MyPrefsShowSidebarMembers = typeof MyPrefsShowSidebarMembersSchema.infer

export const NotificationsSchema = type({ 'unread?': type('string').describe(' true or false') })

export type Notifications = typeof NotificationsSchema.infer

export const NotificationsUnreadSchema = type({
  'value?': type('string').describe(' true or false'),
})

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
})

export type Organizations = typeof OrganizationsSchema.infer

export const OrganizationsDescSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type OrganizationsDesc = typeof OrganizationsDescSchema.infer

export const OrganizationsDisplayNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
})

export type OrganizationsDisplayName = typeof OrganizationsDisplayNameSchema.infer

export const OrganizationsLogoSchema = type({ 'file?': type('string').describe('A file') })

export type OrganizationsLogo = typeof OrganizationsLogoSchema.infer

export const OrganizationsMembersSchema = type({
  'email?': type('string').describe('An email address'),
  'fullName?': type('string').describe(
    'A string with a length of at least 1.  Cannot begin or end with a space.',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type OrganizationsMembers = typeof OrganizationsMembersSchema.infer

export const OrganizationsMembersDeactivatedSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type OrganizationsMembersDeactivated = typeof OrganizationsMembersDeactivatedSchema.infer

export const OrganizationsMembershipsSchema = type({
  'member_fields?': type('string').describe(
    'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
  ),
  'type?': type('string').describe('One of: admin, normal or observer'),
})

export type OrganizationsMemberships = typeof OrganizationsMembershipsSchema.infer

export const OrganizationsNameSchema = type({
  'value?': type('string').describe(
    'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
  ),
})

export type OrganizationsName = typeof OrganizationsNameSchema.infer

export const OrganizationsWebsiteSchema = type({
  'value?': type('string').describe('A URL starting with http:// or https:// or null'),
})

export type OrganizationsWebsite = typeof OrganizationsWebsiteSchema.infer

export const PrefsAssociatedDomainSchema = type({
  'value?': type('string').describe('The google apps domain to link this org to.'),
})

export type PrefsAssociatedDomain = typeof PrefsAssociatedDomainSchema.infer

export const PrefsBackgroundSchema = type({
  'value?': type('string').describe('A standard background name, or the id of a custom background'),
})

export type PrefsBackground = typeof PrefsBackgroundSchema.infer

export const PrefsBoardVisibilityRestrictSchema = type({
  'value?': type('string').describe('One of: admin, none or org'),
})

export type PrefsBoardVisibilityRestrict = typeof PrefsBoardVisibilityRestrictSchema.infer

export const PrefsCalendarFeedEnabledSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type PrefsCalendarFeedEnabled = typeof PrefsCalendarFeedEnabledSchema.infer

export const PrefsCardAgingSchema = type({
  'value?': type('string').describe('One of: pirate or regular'),
})

export type PrefsCardAging = typeof PrefsCardAgingSchema.infer

export const PrefsCardCoversSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsCardCovers = typeof PrefsCardCoversSchema.infer

export const PrefsColorBlindSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsColorBlind = typeof PrefsColorBlindSchema.infer

export const PrefsCommentsSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
})

export type PrefsComments = typeof PrefsCommentsSchema.infer

export const PrefsExternalMembersDisabledSchema = type({
  'value?': type('string').describe(' true or false'),
})

export type PrefsExternalMembersDisabled = typeof PrefsExternalMembersDisabledSchema.infer

export const PrefsGoogleAppsVersionSchema = type({
  'value?': type('string').describe('a number from 1 to 2'),
})

export type PrefsGoogleAppsVersion = typeof PrefsGoogleAppsVersionSchema.infer

export const PrefsInvitationsSchema = type({
  'value?': type('string').describe('One of: admins or members'),
})

export type PrefsInvitations = typeof PrefsInvitationsSchema.infer

export const PrefsLocaleSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 255'),
})

export type PrefsLocale = typeof PrefsLocaleSchema.infer

export const PrefsMinutesBetweenSummariesSchema = type({
  'value?': type('string').describe('-1 (disabled), 1 or 60'),
})

export type PrefsMinutesBetweenSummaries = typeof PrefsMinutesBetweenSummariesSchema.infer

export const PrefsOrgInviteRestrictSchema = type({
  'value?': type('string').describe('An email address with optional expansion tokens'),
})

export type PrefsOrgInviteRestrict = typeof PrefsOrgInviteRestrictSchema.infer

export const PrefsPermissionLevelSchema = type({
  'value?': type('string').describe('One of: private or public'),
})

export type PrefsPermissionLevel = typeof PrefsPermissionLevelSchema.infer

export const PrefsSelfJoinSchema = type({ 'value?': type('string').describe(' true or false') })

export type PrefsSelfJoin = typeof PrefsSelfJoinSchema.infer

export const PrefsVotingSchema = type({
  'value?': type('string').describe('One of: disabled, members, observers, org or public'),
})

export type PrefsVoting = typeof PrefsVotingSchema.infer

export const SessionsSchema = type({
  'idBoard?': type('string').describe(
    'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
  ),
  'status?': type('string').describe('One of: active, disconnected or idle'),
})

export type Sessions = typeof SessionsSchema.infer

export const SessionsStatusSchema = type({
  'value?': type('string').describe('One of: active, disconnected or idle'),
})

export type SessionsStatus = typeof SessionsStatusSchema.infer

export const TokensWebhooksSchema = type({
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model to be monitored'),
})

export type TokensWebhooks = typeof TokensWebhooksSchema.infer

export const WebhooksSchema = type({
  'active?': type('string').describe(' true or false'),
  'callbackURL?': type('string').describe('A valid URL that is reachable with a HEAD request'),
  'description?': type('string').describe('a string with a length from 0 to 16384'),
  'idModel?': type('string').describe('id of the model that should be hooked'),
})

export type Webhooks = typeof WebhooksSchema.infer

export const WebhooksActiveSchema = type({ 'value?': type('string').describe(' true or false') })

export type WebhooksActive = typeof WebhooksActiveSchema.infer

export const WebhooksCallbackURLSchema = type({
  'value?': type('string').describe('A valid URL that is reachable with a HEAD request'),
})

export type WebhooksCallbackURL = typeof WebhooksCallbackURLSchema.infer

export const WebhooksDescriptionSchema = type({
  'value?': type('string').describe('a string with a length from 0 to 16384'),
})

export type WebhooksDescription = typeof WebhooksDescriptionSchema.infer

export const WebhooksIdModelSchema = type({
  'value?': type('string').describe('id of the model to be monitored'),
})

export type WebhooksIdModel = typeof WebhooksIdModelSchema.infer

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
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'display?': 'string',
      'entities?': 'string',
      'fields?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putActionsIdActionHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ActionsSchema['~standard'] },
})

export const deleteActionsIdActionHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionBoardHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionCardHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionCardFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionDisplayHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionEntitiesHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionListHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionListFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionMemberHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionMemberFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionMemberCreatorHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionMemberCreatorFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getActionsIdActionOrganizationHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getActionsIdActionOrganizationFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putActionsIdActionTextHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ActionsTextSchema['~standard'] },
})

export const getActionsIdActionFieldHandler = defineHandler({
  param: { '~standard': type({ idAction: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBatchHandler = defineHandler({
  query: { '~standard': type({ urls: 'string', key: 'string', token: 'string' })['~standard'] },
})

export const postBoardsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsSchema['~standard'] },
})

export const getBoardsIdBoardHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_display?': 'string',
      'actions_format?': 'string',
      'actions_since?': 'string',
      'actions_limit?': 'string',
      'action_fields?': 'string',
      'action_member?': 'string',
      'action_member_fields?': 'string',
      'action_memberCreator?': 'string',
      'action_memberCreator_fields?': 'string',
      'cards?': 'string',
      'card_fields?': 'string',
      'card_attachments?': 'string',
      'card_attachment_fields?': 'string',
      'card_checklists?': 'string',
      'card_stickers?': 'string',
      'boardStars?': 'string',
      'labels?': 'string',
      'label_fields?': 'string',
      'labels_limit?': 'string',
      'lists?': 'string',
      'list_fields?': 'string',
      'memberships?': 'string',
      'memberships_member?': 'string',
      'memberships_member_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'membersInvited?': 'string',
      'membersInvited_fields?': 'string',
      'checklists?': 'string',
      'checklist_fields?': 'string',
      'organization?': 'string',
      'organization_fields?': 'string',
      'organization_memberships?': 'string',
      'myPrefs?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putBoardsIdBoardHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsSchema['~standard'] },
})

export const getBoardsIdBoardActionsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'format?': 'string',
      'since?': 'string',
      'before?': 'string',
      'page?': 'string',
      'idModels?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getBoardsIdBoardBoardStarsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postBoardsIdBoardCalendarKeyGenerateHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBoardsIdBoardCardsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'stickers?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'limit?': 'string',
      'since?': 'string',
      'before?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getBoardsIdBoardCardsFilterHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBoardsIdBoardCardsIdCardHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_display?': 'string',
      'actions_limit?': 'string',
      'action_fields?': 'string',
      'action_memberCreator_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checkItemState_fields?': 'string',
      'labels?': 'string',
      'checklists?': 'string',
      'checklist_fields?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getBoardsIdBoardChecklistsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cards?': 'string',
      'card_fields?': 'string',
      'checkItems?': 'string',
      'checkItem_fields?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postBoardsIdBoardChecklistsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsChecklistsSchema['~standard'] },
})

export const putBoardsIdBoardClosedHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsClosedSchema['~standard'] },
})

export const getBoardsIdBoardDeltasHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const putBoardsIdBoardDescHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsDescSchema['~standard'] },
})

export const postBoardsIdBoardEmailKeyGenerateHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putBoardsIdBoardIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsIdOrganizationSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesBlueHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesBlueSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesGreenHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesGreenSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesOrangeHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesOrangeSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesPurpleHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesPurpleSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesRedHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesRedSchema['~standard'] },
})

export const putBoardsIdBoardLabelNamesYellowHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelNamesYellowSchema['~standard'] },
})

export const getBoardsIdBoardLabelsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', 'limit?': 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const postBoardsIdBoardLabelsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsLabelsSchema['~standard'] },
})

export const getBoardsIdBoardLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idLabel: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getBoardsIdBoardListsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cards?': 'string',
      'card_fields?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postBoardsIdBoardListsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsListsSchema['~standard'] },
})

export const getBoardsIdBoardListsFilterHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postBoardsIdBoardMarkAsViewedHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBoardsIdBoardMembersHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'fields?': 'string',
      'activity?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putBoardsIdBoardMembersHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsMembersSchema['~standard'] },
})

export const getBoardsIdBoardMembersFilterHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsMembersSchema['~standard'] },
})

export const deleteBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBoardsIdBoardMembersIdMemberCardsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'board?': 'string',
      'board_fields?': 'string',
      'list?': 'string',
      'list_fields?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getBoardsIdBoardMembersInvitedHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getBoardsIdBoardMembersInvitedFieldHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getBoardsIdBoardMembershipsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idMembership: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'member?': 'string',
      'member_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', idMembership: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsMembershipsSchema['~standard'] },
})

export const getBoardsIdBoardMyPrefsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putBoardsIdBoardMyPrefsEmailPositionHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsEmailPositionSchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsIdEmailListHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsIdEmailListSchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsShowListGuideHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsShowListGuideSchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsShowSidebarHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsShowSidebarSchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsShowSidebarActivityHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsShowSidebarActivitySchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsShowSidebarBoardActionsSchema['~standard'] },
})

export const putBoardsIdBoardMyPrefsShowSidebarMembersHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MyPrefsShowSidebarMembersSchema['~standard'] },
})

export const putBoardsIdBoardNameHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsNameSchema['~standard'] },
})

export const getBoardsIdBoardOrganizationHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getBoardsIdBoardOrganizationFieldHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postBoardsIdBoardPowerUpsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsPowerUpsSchema['~standard'] },
})

export const deleteBoardsIdBoardPowerUpsPowerUpHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', powerUp: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putBoardsIdBoardPrefsBackgroundHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsBackgroundSchema['~standard'] },
})

export const putBoardsIdBoardPrefsCalendarFeedEnabledHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsCalendarFeedEnabledSchema['~standard'] },
})

export const putBoardsIdBoardPrefsCardAgingHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsCardAgingSchema['~standard'] },
})

export const putBoardsIdBoardPrefsCardCoversHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsCardCoversSchema['~standard'] },
})

export const putBoardsIdBoardPrefsCommentsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsCommentsSchema['~standard'] },
})

export const putBoardsIdBoardPrefsInvitationsHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsInvitationsSchema['~standard'] },
})

export const putBoardsIdBoardPrefsPermissionLevelHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsPermissionLevelSchema['~standard'] },
})

export const putBoardsIdBoardPrefsSelfJoinHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsSelfJoinSchema['~standard'] },
})

export const putBoardsIdBoardPrefsVotingHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsVotingSchema['~standard'] },
})

export const putBoardsIdBoardSubscribedHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': BoardsSubscribedSchema['~standard'] },
})

export const getBoardsIdBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idBoard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postCardsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsSchema['~standard'] },
})

export const getCardsIdCardHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_display?': 'string',
      'actions_limit?': 'string',
      'action_fields?': 'string',
      'action_memberCreator_fields?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'membersVoted?': 'string',
      'memberVoted_fields?': 'string',
      'checkItemStates?': 'string',
      'checkItemState_fields?': 'string',
      'checklists?': 'string',
      'checklist_fields?': 'string',
      'board?': 'string',
      'board_fields?': 'string',
      'list?': 'string',
      'list_fields?': 'string',
      'stickers?': 'string',
      'sticker_fields?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putCardsIdCardHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsSchema['~standard'] },
})

export const deleteCardsIdCardHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardActionsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'format?': 'string',
      'since?': 'string',
      'before?': 'string',
      'page?': 'string',
      'idModels?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postCardsIdCardActionsCommentsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ActionsCommentsSchema['~standard'] },
})

export const putCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsActionsCommentsSchema['~standard'] },
})

export const deleteCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idAction: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardAttachmentsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', 'filter?': 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const postCardsIdCardAttachmentsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsAttachmentsSchema['~standard'] },
})

export const getCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idAttachment: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const deleteCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idAttachment: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardBoardHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getCardsIdCardBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardCheckItemStatesHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler = defineHandler({
  param: {
    '~standard': type({ idCard: 'string', idChecklistCurrent: 'string', idCheckItem: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistIdChecklistCurrentCheckItemSchema['~standard'] },
})

export const postCardsIdCardChecklistIdChecklistCheckItemHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistCheckItemSchema['~standard'] },
})

export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: {
    '~standard': type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler =
  defineHandler({
    param: {
      '~standard': type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })[
        '~standard'
      ],
    },
    query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler = defineHandler({
  param: {
    '~standard': type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistCheckItemNameSchema['~standard'] },
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler = defineHandler({
  param: {
    '~standard': type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistCheckItemPosSchema['~standard'] },
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler = defineHandler({
  param: {
    '~standard': type({ idCard: 'string', idChecklist: 'string', idCheckItem: 'string' })[
      '~standard'
    ],
  },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistCheckItemStateSchema['~standard'] },
})

export const getCardsIdCardChecklistsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cards?': 'string',
      'card_fields?': 'string',
      'checkItems?': 'string',
      'checkItem_fields?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postCardsIdCardChecklistsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsChecklistsSchema['~standard'] },
})

export const deleteCardsIdCardChecklistsIdChecklistHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putCardsIdCardClosedHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsClosedSchema['~standard'] },
})

export const putCardsIdCardDescHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsDescSchema['~standard'] },
})

export const putCardsIdCardDueHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsDueSchema['~standard'] },
})

export const putCardsIdCardIdAttachmentCoverHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdAttachmentCoverSchema['~standard'] },
})

export const putCardsIdCardIdBoardHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdBoardSchema['~standard'] },
})

export const postCardsIdCardIdLabelsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdLabelsSchema['~standard'] },
})

export const deleteCardsIdCardIdLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idLabel: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putCardsIdCardIdListHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdListSchema['~standard'] },
})

export const putCardsIdCardIdMembersHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdMembersSchema['~standard'] },
})

export const postCardsIdCardIdMembersHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsIdMembersSchema['~standard'] },
})

export const deleteCardsIdCardIdMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putCardsIdCardLabelsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsLabelsSchema['~standard'] },
})

export const postCardsIdCardLabelsHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsLabelsSchema['~standard'] },
})

export const deleteCardsIdCardLabelsColorHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', color: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardListHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getCardsIdCardListFieldHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postCardsIdCardMarkAssociatedNotificationsReadHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getCardsIdCardMembersHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getCardsIdCardMembersVotedHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postCardsIdCardMembersVotedHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsMembersVotedSchema['~standard'] },
})

export const deleteCardsIdCardMembersVotedIdMemberHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putCardsIdCardNameHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsNameSchema['~standard'] },
})

export const putCardsIdCardPosHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsPosSchema['~standard'] },
})

export const getCardsIdCardStickersHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postCardsIdCardStickersHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsStickersSchema['~standard'] },
})

export const getCardsIdCardStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idSticker: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putCardsIdCardStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idSticker: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsStickersSchema['~standard'] },
})

export const deleteCardsIdCardStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', idSticker: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putCardsIdCardSubscribedHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': CardsSubscribedSchema['~standard'] },
})

export const getCardsIdCardFieldHandler = defineHandler({
  param: { '~standard': type({ idCard: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postChecklistsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsSchema['~standard'] },
})

export const getChecklistsIdChecklistHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cards?': 'string',
      'card_fields?': 'string',
      'checkItems?': 'string',
      'checkItem_fields?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putChecklistsIdChecklistHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsSchema['~standard'] },
})

export const deleteChecklistsIdChecklistHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getChecklistsIdChecklistBoardHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getChecklistsIdChecklistBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getChecklistsIdChecklistCardsHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'stickers?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'limit?': 'string',
      'since?': 'string',
      'before?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getChecklistsIdChecklistCardsFilterHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', 'fields?': 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const postChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsCheckItemsSchema['~standard'] },
})

export const getChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string', idCheckItem: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string', idCheckItem: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putChecklistsIdChecklistIdCardHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsIdCardSchema['~standard'] },
})

export const putChecklistsIdChecklistNameHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsNameSchema['~standard'] },
})

export const putChecklistsIdChecklistPosHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ChecklistsPosSchema['~standard'] },
})

export const getChecklistsIdChecklistFieldHandler = defineHandler({
  param: { '~standard': type({ idChecklist: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postLabelsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelsSchema['~standard'] },
})

export const getLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelsSchema['~standard'] },
})

export const deleteLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getLabelsIdLabelBoardHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getLabelsIdLabelBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putLabelsIdLabelColorHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelsColorSchema['~standard'] },
})

export const putLabelsIdLabelNameHandler = defineHandler({
  param: { '~standard': type({ idLabel: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': LabelsNameSchema['~standard'] },
})

export const postListsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsSchema['~standard'] },
})

export const getListsIdListHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cards?': 'string',
      'card_fields?': 'string',
      'board?': 'string',
      'board_fields?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putListsIdListHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsSchema['~standard'] },
})

export const getListsIdListActionsHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'format?': 'string',
      'since?': 'string',
      'before?': 'string',
      'page?': 'string',
      'idModels?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postListsIdListArchiveAllCardsHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getListsIdListBoardHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getListsIdListBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idList: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getListsIdListCardsHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'stickers?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'limit?': 'string',
      'since?': 'string',
      'before?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postListsIdListCardsHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsCardsSchema['~standard'] },
})

export const getListsIdListCardsFilterHandler = defineHandler({
  param: { '~standard': type({ idList: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putListsIdListClosedHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsClosedSchema['~standard'] },
})

export const putListsIdListIdBoardHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsIdBoardSchema['~standard'] },
})

export const postListsIdListMoveAllCardsHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsMoveAllCardsSchema['~standard'] },
})

export const putListsIdListNameHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsNameSchema['~standard'] },
})

export const putListsIdListPosHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsPosSchema['~standard'] },
})

export const putListsIdListSubscribedHandler = defineHandler({
  param: { '~standard': type({ idList: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': ListsSubscribedSchema['~standard'] },
})

export const getListsIdListFieldHandler = defineHandler({
  param: { '~standard': type({ idList: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_display?': 'string',
      'actions_limit?': 'string',
      'action_fields?': 'string',
      'action_since?': 'string',
      'action_before?': 'string',
      'cards?': 'string',
      'card_fields?': 'string',
      'card_members?': 'string',
      'card_member_fields?': 'string',
      'card_attachments?': 'string',
      'card_attachment_fields?': 'string',
      'card_stickers?': 'string',
      'boards?': 'string',
      'board_fields?': 'string',
      'board_actions?': 'string',
      'board_actions_entities?': 'string',
      'board_actions_display?': 'string',
      'board_actions_format?': 'string',
      'board_actions_since?': 'string',
      'board_actions_limit?': 'string',
      'board_action_fields?': 'string',
      'board_lists?': 'string',
      'board_memberships?': 'string',
      'board_organization?': 'string',
      'board_organization_fields?': 'string',
      'boardsInvited?': 'string',
      'boardsInvited_fields?': 'string',
      'boardStars?': 'string',
      'savedSearches?': 'string',
      'organizations?': 'string',
      'organization_fields?': 'string',
      'organization_paid_account?': 'string',
      'organizationsInvited?': 'string',
      'organizationsInvited_fields?': 'string',
      'notifications?': 'string',
      'notifications_entities?': 'string',
      'notifications_display?': 'string',
      'notifications_limit?': 'string',
      'notification_fields?': 'string',
      'notification_memberCreator?': 'string',
      'notification_memberCreator_fields?': 'string',
      'notification_before?': 'string',
      'notification_since?': 'string',
      'tokens?': 'string',
      'paid_account?': 'string',
      'boardBackgrounds?': 'string',
      'customBoardBackgrounds?': 'string',
      'customStickers?': 'string',
      'customEmoji?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSchema['~standard'] },
})

export const getMembersIdMemberActionsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'format?': 'string',
      'since?': 'string',
      'before?': 'string',
      'page?': 'string',
      'idModels?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postMembersIdMemberAvatarHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersAvatarSchema['~standard'] },
})

export const putMembersIdMemberAvatarSourceHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersAvatarSourceSchema['~standard'] },
})

export const putMembersIdMemberBioHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBioSchema['~standard'] },
})

export const getMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardBackgroundsSchema['~standard'] },
})

export const getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardBackgroundsSchema['~standard'] },
})

export const deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberBoardStarsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postMembersIdMemberBoardStarsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardStarsSchema['~standard'] },
})

export const getMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardStar: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardStar: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardStarsSchema['~standard'] },
})

export const deleteMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardStar: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardStar: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardStarsIdBoardSchema['~standard'] },
})

export const putMembersIdMemberBoardStarsIdBoardStarPosHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardStar: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersBoardStarsPosSchema['~standard'] },
})

export const getMembersIdMemberBoardsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'fields?': 'string',
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_limit?': 'string',
      'actions_format?': 'string',
      'actions_since?': 'string',
      'action_fields?': 'string',
      'memberships?': 'string',
      'organization?': 'string',
      'organization_fields?': 'string',
      'lists?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getMembersIdMemberBoardsFilterHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberBoardsInvitedHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getMembersIdMemberBoardsInvitedFieldHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberCardsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'stickers?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'limit?': 'string',
      'since?': 'string',
      'before?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getMembersIdMemberCardsFilterHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersCustomBoardBackgroundsSchema['~standard'] },
})

export const getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersCustomBoardBackgroundsSchema['~standard'] },
})

export const deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idBoardBackground: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberCustomEmojiHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postMembersIdMemberCustomEmojiHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersCustomEmojiSchema['~standard'] },
})

export const getMembersIdMemberCustomEmojiIdCustomEmojiHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idCustomEmoji: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getMembersIdMemberCustomStickersHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const postMembersIdMemberCustomStickersHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersCustomStickersSchema['~standard'] },
})

export const getMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idCustomSticker: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const deleteMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idCustomSticker: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberDeltasHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const putMembersIdMemberFullNameHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersFullNameSchema['~standard'] },
})

export const putMembersIdMemberInitialsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersInitialsSchema['~standard'] },
})

export const getMembersIdMemberNotificationsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'read_filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'page?': 'string',
      'before?': 'string',
      'since?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getMembersIdMemberNotificationsFilterHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postMembersIdMemberOneTimeMessagesDismissedHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersOneTimeMessagesDismissedSchema['~standard'] },
})

export const getMembersIdMemberOrganizationsHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'fields?': 'string',
      'paid_account?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getMembersIdMemberOrganizationsFilterHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getMembersIdMemberOrganizationsInvitedHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getMembersIdMemberOrganizationsInvitedFieldHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putMembersIdMemberPrefsColorBlindHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsColorBlindSchema['~standard'] },
})

export const putMembersIdMemberPrefsLocaleHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsLocaleSchema['~standard'] },
})

export const putMembersIdMemberPrefsMinutesBetweenSummariesHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsMinutesBetweenSummariesSchema['~standard'] },
})

export const getMembersIdMemberSavedSearchesHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postMembersIdMemberSavedSearchesHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSavedSearchesSchema['~standard'] },
})

export const getMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSavedSearchesSchema['~standard'] },
})

export const deleteMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putMembersIdMemberSavedSearchesIdSavedSearchNameHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSavedSearchesNameSchema['~standard'] },
})

export const putMembersIdMemberSavedSearchesIdSavedSearchPosHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSavedSearchesPosSchema['~standard'] },
})

export const putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', idSavedSearch: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersSavedSearchesQuerySchema['~standard'] },
})

export const getMembersIdMemberTokensHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'filter?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const putMembersIdMemberUsernameHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': MembersUsernameSchema['~standard'] },
})

export const getMembersIdMemberFieldHandler = defineHandler({
  param: { '~standard': type({ idMember: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postNotificationsAllReadHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'display?': 'string',
      'entities?': 'string',
      'fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      'board?': 'string',
      'board_fields?': 'string',
      'list?': 'string',
      'card?': 'string',
      'card_fields?': 'string',
      'organization?': 'string',
      'organization_fields?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putNotificationsIdNotificationHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': NotificationsSchema['~standard'] },
})

export const getNotificationsIdNotificationBoardHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationBoardFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationCardHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationCardFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationDisplayHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationEntitiesHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationListHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationListFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationMemberHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationMemberFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationMemberCreatorHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationMemberCreatorFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getNotificationsIdNotificationOrganizationHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getNotificationsIdNotificationOrganizationFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putNotificationsIdNotificationUnreadHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': NotificationsUnreadSchema['~standard'] },
})

export const getNotificationsIdNotificationFieldHandler = defineHandler({
  param: { '~standard': type({ idNotification: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postOrganizationsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsSchema['~standard'] },
})

export const getOrganizationsIdOrgHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_display?': 'string',
      'actions_limit?': 'string',
      'action_fields?': 'string',
      'memberships?': 'string',
      'memberships_member?': 'string',
      'memberships_member_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'member_activity?': 'string',
      'membersInvited?': 'string',
      'membersInvited_fields?': 'string',
      'boards?': 'string',
      'board_fields?': 'string',
      'board_actions?': 'string',
      'board_actions_entities?': 'string',
      'board_actions_display?': 'string',
      'board_actions_format?': 'string',
      'board_actions_since?': 'string',
      'board_actions_limit?': 'string',
      'board_action_fields?': 'string',
      'board_lists?': 'string',
      'paid_account?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putOrganizationsIdOrgHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsSchema['~standard'] },
})

export const deleteOrganizationsIdOrgHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getOrganizationsIdOrgActionsHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'entities?': 'string',
      'display?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      'limit?': 'string',
      'format?': 'string',
      'since?': 'string',
      'before?': 'string',
      'page?': 'string',
      'idModels?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      'memberCreator?': 'string',
      'memberCreator_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getOrganizationsIdOrgBoardsHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'fields?': 'string',
      'actions?': 'string',
      'actions_entities?': 'string',
      'actions_limit?': 'string',
      'actions_format?': 'string',
      'actions_since?': 'string',
      'action_fields?': 'string',
      'memberships?': 'string',
      'organization?': 'string',
      'organization_fields?': 'string',
      'lists?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getOrganizationsIdOrgBoardsFilterHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getOrganizationsIdOrgDeltasHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' })[
      '~standard'
    ],
  },
})

export const putOrganizationsIdOrgDescHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsDescSchema['~standard'] },
})

export const putOrganizationsIdOrgDisplayNameHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsDisplayNameSchema['~standard'] },
})

export const postOrganizationsIdOrgLogoHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsLogoSchema['~standard'] },
})

export const deleteOrganizationsIdOrgLogoHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getOrganizationsIdOrgMembersHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'fields?': 'string',
      'activity?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putOrganizationsIdOrgMembersHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsMembersSchema['~standard'] },
})

export const getOrganizationsIdOrgMembersFilterHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', filter: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsMembersSchema['~standard'] },
})

export const deleteOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const deleteOrganizationsIdOrgMembersIdMemberAllHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getOrganizationsIdOrgMembersIdMemberCardsHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMember: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'attachments?': 'string',
      'attachment_fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'checkItemStates?': 'string',
      'checklists?': 'string',
      'board?': 'string',
      'board_fields?': 'string',
      'list?': 'string',
      'list_fields?': 'string',
      'filter?': 'string',
      'fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putOrganizationsIdOrgMembersIdMemberDeactivatedHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMember: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsMembersDeactivatedSchema['~standard'] },
})

export const getOrganizationsIdOrgMembersInvitedHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getOrganizationsIdOrgMembersInvitedFieldHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getOrganizationsIdOrgMembershipsHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'member?': 'string',
      'member_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMembership: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'member?': 'string',
      'member_fields?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const putOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', idMembership: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsMembershipsSchema['~standard'] },
})

export const putOrganizationsIdOrgNameHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsNameSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsAssociatedDomainSchema['~standard'] },
})

export const deleteOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsBoardVisibilityRestrictSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsBoardVisibilityRestrictSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsBoardVisibilityRestrictSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsExternalMembersDisabledHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsExternalMembersDisabledSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsGoogleAppsVersionHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsGoogleAppsVersionSchema['~standard'] },
})

export const putOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsOrgInviteRestrictSchema['~standard'] },
})

export const deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ value: 'string', key: 'string', token: 'string' })['~standard'] },
})

export const putOrganizationsIdOrgPrefsPermissionLevelHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': PrefsPermissionLevelSchema['~standard'] },
})

export const putOrganizationsIdOrgWebsiteHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': OrganizationsWebsiteSchema['~standard'] },
})

export const getOrganizationsIdOrgFieldHandler = defineHandler({
  param: { '~standard': type({ idOrg: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'idBoards?': 'string',
      idOrganizations: 'string',
      'idCards?': 'string',
      'modelTypes?': 'string',
      'board_fields?': 'string',
      'boards_limit?': 'string',
      'card_fields?': 'string',
      'cards_limit?': 'string',
      'cards_page?': 'string',
      'card_board?': 'string',
      'card_list?': 'string',
      'card_members?': 'string',
      'card_stickers?': 'string',
      'card_attachments?': 'string',
      'organization_fields?': 'string',
      'organizations_limit?': 'string',
      'member_fields?': 'string',
      'members_limit?': 'string',
      'partial?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const getSearchMembersHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': 'string',
      'idBoard?': 'string',
      'idOrganization?': 'string',
      'onlyOrgMembers?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const postSessionsHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': SessionsSchema['~standard'] },
})

export const getSessionsSocketHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putSessionsIdSessionHandler = defineHandler({
  param: { '~standard': type({ idSession: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': SessionsSchema['~standard'] },
})

export const putSessionsIdSessionStatusHandler = defineHandler({
  param: { '~standard': type({ idSession: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': SessionsStatusSchema['~standard'] },
})

export const getTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'webhooks?': 'string',
      key: 'string',
      token: 'string',
    })['~standard'],
  },
})

export const deleteTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getTokensTokenMemberHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'fields?': 'string', key: 'string', token: 'string' })['~standard'],
  },
})

export const getTokensTokenMemberFieldHandler = defineHandler({
  param: { '~standard': type({ token: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putTokensTokenWebhooksHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': TokensWebhooksSchema['~standard'] },
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': TokensWebhooksSchema['~standard'] },
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ token: 'string', idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ token: 'string', idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getTokensTokenFieldHandler = defineHandler({
  param: { '~standard': type({ token: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const getTypesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksSchema['~standard'] },
})

export const putWebhooksIndexHandler = defineHandler({
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksSchema['~standard'] },
})

export const getWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksSchema['~standard'] },
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})

export const putWebhooksIdWebhookActiveHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksActiveSchema['~standard'] },
})

export const putWebhooksIdWebhookCallbackURLHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksCallbackURLSchema['~standard'] },
})

export const putWebhooksIdWebhookDescriptionHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksDescriptionSchema['~standard'] },
})

export const putWebhooksIdWebhookIdModelHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
  json: { '~standard': WebhooksIdModelSchema['~standard'] },
})

export const getWebhooksIdWebhookFieldHandler = defineHandler({
  param: { '~standard': type({ idWebhook: 'string', field: 'string' })['~standard'] },
  query: { '~standard': type({ key: 'string', token: 'string' })['~standard'] },
})
