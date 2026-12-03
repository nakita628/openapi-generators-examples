import * as z from 'zod'

export const ActionsSchema = z.object({
  text: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type Actions = z.infer<typeof ActionsSchema>

export const ActionsCommentsSchema = z.object({
  text: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type ActionsComments = z.infer<typeof ActionsCommentsSchema>

export const ActionsTextSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type ActionsText = z.infer<typeof ActionsTextSchema>

export const BoardsSchema = z.object({
  closed: z.string().meta({ description: ' true or false' }).exactOptional(),
  desc: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  idBoardSource: z
    .string()
    .meta({ description: 'The id of the board to copy into the new board' })
    .exactOptional(),
  idOrganization: z
    .string()
    .meta({ description: 'The id or name of the organization to add the board to.' })
    .exactOptional(),
  keepFromSource: z
    .string()
    .meta({ description: 'Components of the source board to copy.' })
    .exactOptional(),
  'labelNames/blue': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  'labelNames/green': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  'labelNames/orange': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  'labelNames/purple': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  'labelNames/red': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  'labelNames/yellow': z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  powerUps: z
    .string()
    .meta({ description: 'all or a comma-separated list of: calendar, cardAging, recap or voting' })
    .exactOptional(),
  'prefs/background': z
    .string()
    .meta({ description: 'A standard background name, or the id of a custom background' })
    .exactOptional(),
  'prefs/calendarFeedEnabled': z.string().meta({ description: ' true or false' }).exactOptional(),
  'prefs/cardAging': z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
  'prefs/cardCovers': z.string().meta({ description: ' true or false' }).exactOptional(),
  'prefs/comments': z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
  'prefs/invitations': z
    .string()
    .meta({ description: 'One of: admins or members' })
    .exactOptional(),
  'prefs/permissionLevel': z
    .string()
    .meta({ description: 'One of: org, private or public' })
    .exactOptional(),
  'prefs/selfJoin': z.string().meta({ description: ' true or false' }).exactOptional(),
  'prefs/voting': z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
  prefs_background: z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  prefs_cardAging: z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
  prefs_cardCovers: z.string().meta({ description: ' true or false' }).exactOptional(),
  prefs_comments: z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
  prefs_invitations: z.string().meta({ description: 'One of: admins or members' }).exactOptional(),
  prefs_permissionLevel: z
    .string()
    .meta({ description: 'One of: org, private or public' })
    .exactOptional(),
  prefs_selfJoin: z.string().meta({ description: ' true or false' }).exactOptional(),
  prefs_voting: z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
  subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type Boards = z.infer<typeof BoardsSchema>

export const BoardsChecklistsSchema = z.object({
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type BoardsChecklists = z.infer<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type BoardsClosed = z.infer<typeof BoardsClosedSchema>

export const BoardsDescSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type BoardsDesc = z.infer<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type BoardsIdOrganization = z.infer<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = z.object({
  color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type BoardsLabels = z.infer<typeof BoardsLabelsSchema>

export const BoardsListsSchema = z.object({
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type BoardsLists = z.infer<typeof BoardsListsSchema>

export const BoardsMembersSchema = z.object({
  email: z.string().meta({ description: 'An email address' }).exactOptional(),
  fullName: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
  type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
})

export type BoardsMembers = z.infer<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = z.object({
  member_fields: z
    .string()
    .meta({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    })
    .exactOptional(),
  type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
})

export type BoardsMemberships = z.infer<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type BoardsName = z.infer<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = z.object({
  value: z
    .string()
    .meta({ description: 'One of: calendar, cardAging, recap or voting' })
    .exactOptional(),
})

export type BoardsPowerUps = z.infer<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type BoardsSubscribed = z.infer<typeof BoardsSubscribedSchema>

export const CardsSchema = z.object({
  closed: z.string().meta({ description: ' true or false' }).exactOptional(),
  desc: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
  fileSource: z.string().meta({ description: 'A file' }).exactOptional(),
  idAttachmentCover: z
    .string()
    .meta({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    })
    .exactOptional(),
  idBoard: z
    .string()
    .meta({ description: 'id of the board the card should be moved to' })
    .exactOptional(),
  idCardSource: z
    .string()
    .meta({ description: 'The id of the card to copy into a new card.' })
    .exactOptional(),
  idLabels: z
    .string()
    .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
    .exactOptional(),
  idList: z
    .string()
    .meta({ description: 'id of the list that the card should be added to' })
    .exactOptional(),
  idMembers: z
    .string()
    .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
    .exactOptional(),
  keepFromSource: z
    .string()
    .meta({ description: 'Properties of the card to copy over from the source.' })
    .exactOptional(),
  labels: z
    .string()
    .meta({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
    })
    .exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
  subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
  urlSource: z
    .string()
    .meta({ description: 'A URL starting with http:// or https:// or null' })
    .exactOptional(),
})

export type Cards = z.infer<typeof CardsSchema>

export const CardsActionsCommentsSchema = z.object({
  text: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type CardsActionsComments = z.infer<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = z.object({
  file: z.string().meta({ description: 'A file' }).exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'a string with a length from 0 to 256' })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 256' }).exactOptional(),
  url: z
    .string()
    .meta({ description: 'A URL starting with http:// or https:// or null' })
    .exactOptional(),
})

export type CardsAttachments = z.infer<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = z.object({
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type CardsChecklistCheckItem = z.infer<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type CardsChecklistCheckItemName = z.infer<typeof CardsChecklistCheckItemNameSchema>

export const CardsChecklistCheckItemPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type CardsChecklistCheckItemPos = z.infer<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = z.object({
  value: z
    .string()
    .meta({ description: 'One of: complete, false, incomplete or true' })
    .exactOptional(),
})

export type CardsChecklistCheckItemState = z.infer<typeof CardsChecklistCheckItemStateSchema>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = z.object({
  idChecklist: z.string().meta({ description: 'An id, or null' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'One of: complete, false, incomplete or true' })
    .exactOptional(),
})

export type CardsChecklistIdChecklistCurrentCheckItem = z.infer<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = z.object({
  idChecklistSource: z
    .string()
    .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  value: z
    .string()
    .meta({
      description: 'The id of the checklist to add to the card, or null to create a new one.',
    })
    .exactOptional(),
})

export type CardsChecklists = z.infer<typeof CardsChecklistsSchema>

export const CardsClosedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type CardsClosed = z.infer<typeof CardsClosedSchema>

export const CardsDescSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type CardsDesc = z.infer<typeof CardsDescSchema>

export const CardsDueSchema = z.object({
  value: z.string().meta({ description: 'A date, or null' }).exactOptional(),
})

export type CardsDue = z.infer<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    })
    .exactOptional(),
})

export type CardsIdAttachmentCover = z.infer<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = z.object({
  idList: z
    .string()
    .meta({ description: 'id of the list that the card should be moved to on the new board' })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'id of the board the card should be moved to' })
    .exactOptional(),
})

export type CardsIdBoard = z.infer<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = z.object({
  value: z.string().meta({ description: 'The id of the label to add' }).exactOptional(),
})

export type CardsIdLabels = z.infer<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = z.object({
  value: z
    .string()
    .meta({ description: 'id of the list the card should be moved to' })
    .exactOptional(),
})

export type CardsIdList = z.infer<typeof CardsIdListSchema>

export const CardsIdMembersSchema = z.object({
  value: z
    .string()
    .meta({ description: 'The id of the member to add to the card' })
    .exactOptional(),
})

export type CardsIdMembers = z.infer<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = z.object({
  color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  value: z
    .string()
    .meta({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    })
    .exactOptional(),
})

export type CardsLabels = z.infer<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = z.object({
  value: z
    .string()
    .meta({ description: 'The id of the member to vote &#39;yes&#39; on the card' })
    .exactOptional(),
})

export type CardsMembersVoted = z.infer<typeof CardsMembersVotedSchema>

export const CardsNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type CardsName = z.infer<typeof CardsNameSchema>

export const CardsPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type CardsPos = z.infer<typeof CardsPosSchema>

export const CardsStickersSchema = z.object({
  image: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  left: z.string().meta({ description: 'undefined' }).exactOptional(),
  rotate: z.string().meta({ description: 'undefined' }).exactOptional(),
  top: z.string().meta({ description: 'undefined' }).exactOptional(),
  zIndex: z
    .string()
    .meta({ description: 'Valid Z values for stickers, must be an integer' })
    .exactOptional(),
})

export type CardsStickers = z.infer<typeof CardsStickersSchema>

export const CardsSubscribedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type CardsSubscribed = z.infer<typeof CardsSubscribedSchema>

export const ChecklistsSchema = z.object({
  idBoard: z
    .string()
    .meta({ description: 'id of the board that the checklist should be added to' })
    .exactOptional(),
  idCard: z
    .string()
    .meta({ description: 'id of the card that the checklist should be added to' })
    .exactOptional(),
  idChecklistSource: z
    .string()
    .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type Checklists = z.infer<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = z.object({
  checked: z.string().meta({ description: ' true or false' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type ChecklistsCheckItems = z.infer<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = z.object({
  value: z
    .string()
    .meta({ description: 'The id of the card that the checklist is on' })
    .exactOptional(),
})

export type ChecklistsIdCard = z.infer<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type ChecklistsName = z.infer<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type ChecklistsPos = z.infer<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesBlue = z.infer<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesGreen = z.infer<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesOrange = z.infer<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesPurple = z.infer<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesRed = z.infer<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelNamesYellow = z.infer<typeof LabelNamesYellowSchema>

export const LabelsSchema = z.object({
  color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
  idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type Labels = z.infer<typeof LabelsSchema>

export const LabelsColorSchema = z.object({
  value: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
})

export type LabelsColor = z.infer<typeof LabelsColorSchema>

export const LabelsNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type LabelsName = z.infer<typeof LabelsNameSchema>

export const ListsSchema = z.object({
  closed: z.string().meta({ description: ' true or false' }).exactOptional(),
  idBoard: z
    .string()
    .meta({ description: 'id of the board that the list should be added to' })
    .exactOptional(),
  idListSource: z
    .string()
    .meta({ description: 'The id of the list to copy into a new list.' })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
  subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type Lists = z.infer<typeof ListsSchema>

export const ListsCardsSchema = z.object({
  desc: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
  idMembers: z
    .string()
    .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
    .exactOptional(),
  labels: z
    .string()
    .meta({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type ListsCards = z.infer<typeof ListsCardsSchema>

export const ListsClosedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type ListsClosed = z.infer<typeof ListsClosedSchema>

export const ListsIdBoardSchema = z.object({
  pos: z.string().meta({ description: 'position of the list on the new board' }).exactOptional(),
  value: z
    .string()
    .meta({ description: 'id of the board the list should be moved to' })
    .exactOptional(),
})

export type ListsIdBoard = z.infer<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = z.object({
  idBoard: z
    .string()
    .meta({ description: 'id of the board that the cards should be moved to' })
    .exactOptional(),
})

export type ListsMoveAllCards = z.infer<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type ListsName = z.infer<typeof ListsNameSchema>

export const ListsPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type ListsPos = z.infer<typeof ListsPosSchema>

export const ListsSubscribedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type ListsSubscribed = z.infer<typeof ListsSubscribedSchema>

export const MembersSchema = z.object({
  avatarSource: z
    .string()
    .meta({ description: 'One of: gravatar, none or upload' })
    .exactOptional(),
  bio: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  fullName: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
  initials: z
    .string()
    .meta({ description: 'A string with a length from 1 to 4.  Cannot begin or end with a space' })
    .exactOptional(),
  'prefs/colorBlind': z.string().meta({ description: ' true or false' }).exactOptional(),
  'prefs/locale': z
    .string()
    .meta({ description: 'a string with a length from 0 to 255' })
    .exactOptional(),
  'prefs/minutesBetweenSummaries': z
    .string()
    .meta({ description: '-1 (disabled), 1 or 60' })
    .exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    })
    .exactOptional(),
})

export type Members = z.infer<typeof MembersSchema>

export const MembersAvatarSchema = z.object({
  file: z.string().meta({ description: 'A file' }).exactOptional(),
})

export type MembersAvatar = z.infer<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = z.object({
  value: z.string().meta({ description: 'One of: gravatar, none or upload' }).exactOptional(),
})

export type MembersAvatarSource = z.infer<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type MembersBio = z.infer<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = z.object({
  brightness: z.string().meta({ description: 'One of: dark, light or unknown' }).exactOptional(),
  file: z.string().meta({ description: 'A file' }).exactOptional(),
  tile: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MembersBoardBackgrounds = z.infer<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = z.object({
  idBoard: z.string().meta({ description: 'The id of the board to star' }).exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type MembersBoardStars = z.infer<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = z.object({
  value: z.string().meta({ description: 'An id' }).exactOptional(),
})

export type MembersBoardStarsIdBoard = z.infer<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type MembersBoardStarsPos = z.infer<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = z.object({
  brightness: z.string().meta({ description: 'One of: dark, light or unknown' }).exactOptional(),
  file: z.string().meta({ description: 'A file' }).exactOptional(),
  tile: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MembersCustomBoardBackgrounds = z.infer<typeof MembersCustomBoardBackgroundsSchema>

export const MembersCustomEmojiSchema = z.object({
  file: z.string().meta({ description: 'A file' }).exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 2 to 64' }).exactOptional(),
})

export type MembersCustomEmoji = z.infer<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = z.object({
  file: z.string().meta({ description: 'A file' }).exactOptional(),
})

export type MembersCustomStickers = z.infer<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = z.object({
  value: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
})

export type MembersFullName = z.infer<typeof MembersFullNameSchema>

export const MembersInitialsSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A string with a length from 1 to 4.  Cannot begin or end with a space' })
    .exactOptional(),
})

export type MembersInitials = z.infer<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = z.object({
  value: z.string().meta({ description: 'Type of message dismissed' }).exactOptional(),
})

export type MembersOneTimeMessagesDismissed = z.infer<typeof MembersOneTimeMessagesDismissedSchema>

export const MembersSavedSearchesSchema = z.object({
  name: z
    .string()
    .meta({ description: 'A non-empty string with at least one non-space character' })
    .exactOptional(),
  pos: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
  query: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type MembersSavedSearches = z.infer<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A non-empty string with at least one non-space character' })
    .exactOptional(),
})

export type MembersSavedSearchesName = z.infer<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A position. top , bottom , or a positive number.' })
    .exactOptional(),
})

export type MembersSavedSearchesPos = z.infer<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 1 to 16384' }).exactOptional(),
})

export type MembersSavedSearchesQuery = z.infer<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    })
    .exactOptional(),
})

export type MembersUsername = z.infer<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = z.object({
  value: z.string().meta({ description: 'One of: bottom or top' }).exactOptional(),
})

export type MyPrefsEmailPosition = z.infer<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = z.object({
  value: z.string().meta({ description: 'An id' }).exactOptional(),
})

export type MyPrefsIdEmailList = z.infer<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MyPrefsShowListGuide = z.infer<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MyPrefsShowSidebar = z.infer<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MyPrefsShowSidebarActivity = z.infer<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MyPrefsShowSidebarBoardActions = z.infer<typeof MyPrefsShowSidebarBoardActionsSchema>

export const MyPrefsShowSidebarMembersSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type MyPrefsShowSidebarMembers = z.infer<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = z.object({
  unread: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type Notifications = z.infer<typeof NotificationsSchema>

export const NotificationsUnreadSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type NotificationsUnread = z.infer<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = z.object({
  desc: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  displayName: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
  'prefs/associatedDomain': z
    .string()
    .meta({ description: 'The google apps domain to link this org to.' })
    .exactOptional(),
  'prefs/boardVisibilityRestrict/org': z
    .string()
    .meta({ description: 'One of: admin, none or org' })
    .exactOptional(),
  'prefs/boardVisibilityRestrict/private': z
    .string()
    .meta({ description: 'One of: admin, none or org' })
    .exactOptional(),
  'prefs/boardVisibilityRestrict/public': z
    .string()
    .meta({ description: 'One of: admin, none or org' })
    .exactOptional(),
  'prefs/externalMembersDisabled': z
    .string()
    .meta({ description: ' true or false' })
    .exactOptional(),
  'prefs/googleAppsVersion': z
    .string()
    .meta({ description: 'a number from 1 to 2' })
    .exactOptional(),
  'prefs/orgInviteRestrict': z
    .string()
    .meta({ description: 'An email address with optional expansion tokens' })
    .exactOptional(),
  'prefs/permissionLevel': z
    .string()
    .meta({ description: 'One of: private or public' })
    .exactOptional(),
  website: z
    .string()
    .meta({ description: 'A URL starting with http:// or https:// or null' })
    .exactOptional(),
})

export type Organizations = z.infer<typeof OrganizationsSchema>

export const OrganizationsDescSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type OrganizationsDesc = z.infer<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = z.object({
  value: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
})

export type OrganizationsDisplayName = z.infer<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = z.object({
  file: z.string().meta({ description: 'A file' }).exactOptional(),
})

export type OrganizationsLogo = z.infer<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = z.object({
  email: z.string().meta({ description: 'An email address' }).exactOptional(),
  fullName: z
    .string()
    .meta({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    })
    .exactOptional(),
  type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
})

export type OrganizationsMembers = z.infer<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type OrganizationsMembersDeactivated = z.infer<typeof OrganizationsMembersDeactivatedSchema>

export const OrganizationsMembershipsSchema = z.object({
  member_fields: z
    .string()
    .meta({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    })
    .exactOptional(),
  type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
})

export type OrganizationsMemberships = z.infer<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    })
    .exactOptional(),
})

export type OrganizationsName = z.infer<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A URL starting with http:// or https:// or null' })
    .exactOptional(),
})

export type OrganizationsWebsite = z.infer<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = z.object({
  value: z
    .string()
    .meta({ description: 'The google apps domain to link this org to.' })
    .exactOptional(),
})

export type PrefsAssociatedDomain = z.infer<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A standard background name, or the id of a custom background' })
    .exactOptional(),
})

export type PrefsBackground = z.infer<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = z.object({
  value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
})

export type PrefsBoardVisibilityRestrict = z.infer<typeof PrefsBoardVisibilityRestrictSchema>

export const PrefsCalendarFeedEnabledSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type PrefsCalendarFeedEnabled = z.infer<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = z.object({
  value: z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
})

export type PrefsCardAging = z.infer<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type PrefsCardCovers = z.infer<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type PrefsColorBlind = z.infer<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = z.object({
  value: z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
})

export type PrefsComments = z.infer<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type PrefsExternalMembersDisabled = z.infer<typeof PrefsExternalMembersDisabledSchema>

export const PrefsGoogleAppsVersionSchema = z.object({
  value: z.string().meta({ description: 'a number from 1 to 2' }).exactOptional(),
})

export type PrefsGoogleAppsVersion = z.infer<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = z.object({
  value: z.string().meta({ description: 'One of: admins or members' }).exactOptional(),
})

export type PrefsInvitations = z.infer<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 255' }).exactOptional(),
})

export type PrefsLocale = z.infer<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = z.object({
  value: z.string().meta({ description: '-1 (disabled), 1 or 60' }).exactOptional(),
})

export type PrefsMinutesBetweenSummaries = z.infer<typeof PrefsMinutesBetweenSummariesSchema>

export const PrefsOrgInviteRestrictSchema = z.object({
  value: z
    .string()
    .meta({ description: 'An email address with optional expansion tokens' })
    .exactOptional(),
})

export type PrefsOrgInviteRestrict = z.infer<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = z.object({
  value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
})

export type PrefsPermissionLevel = z.infer<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type PrefsSelfJoin = z.infer<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = z.object({
  value: z
    .string()
    .meta({ description: 'One of: disabled, members, observers, org or public' })
    .exactOptional(),
})

export type PrefsVoting = z.infer<typeof PrefsVotingSchema>

export const SessionsSchema = z.object({
  idBoard: z
    .string()
    .meta({
      description:
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'One of: active, disconnected or idle' }).exactOptional(),
})

export type Sessions = z.infer<typeof SessionsSchema>

export const SessionsStatusSchema = z.object({
  value: z.string().meta({ description: 'One of: active, disconnected or idle' }).exactOptional(),
})

export type SessionsStatus = z.infer<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = z.object({
  callbackURL: z
    .string()
    .meta({ description: 'A valid URL that is reachable with a HEAD request' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  idModel: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
})

export type TokensWebhooks = z.infer<typeof TokensWebhooksSchema>

export const WebhooksSchema = z.object({
  active: z.string().meta({ description: ' true or false' }).exactOptional(),
  callbackURL: z
    .string()
    .meta({ description: 'A valid URL that is reachable with a HEAD request' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'a string with a length from 0 to 16384' })
    .exactOptional(),
  idModel: z
    .string()
    .meta({ description: 'id of the model that should be hooked' })
    .exactOptional(),
})

export type Webhooks = z.infer<typeof WebhooksSchema>

export const WebhooksActiveSchema = z.object({
  value: z.string().meta({ description: ' true or false' }).exactOptional(),
})

export type WebhooksActive = z.infer<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = z.object({
  value: z
    .string()
    .meta({ description: 'A valid URL that is reachable with a HEAD request' })
    .exactOptional(),
})

export type WebhooksCallbackURL = z.infer<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = z.object({
  value: z.string().meta({ description: 'a string with a length from 0 to 16384' }).exactOptional(),
})

export type WebhooksDescription = z.infer<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = z.object({
  value: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
})

export type WebhooksIdModel = z.infer<typeof WebhooksIdModelSchema>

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
