import { defineHandler } from 'hono/factory'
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

export const getActionsIdActionHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    display: z.string().exactOptional(),
    entities: z.string().exactOptional(),
    fields: z.string().default('all').exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putActionsIdActionHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ActionsSchema,
})

export const deleteActionsIdActionHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionBoardHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionBoardFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionCardHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionCardFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionDisplayHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionEntitiesHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionListHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionListFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionMemberHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionMemberFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionMemberCreatorHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionMemberCreatorFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getActionsIdActionOrganizationHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getActionsIdActionOrganizationFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putActionsIdActionTextHandler = defineHandler({
  param: z.object({ idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ActionsTextSchema,
})

export const getActionsIdActionFieldHandler = defineHandler({
  param: z.object({ idAction: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBatchHandler = defineHandler({
  query: z.object({ urls: z.string(), key: z.string(), token: z.string() }),
})

export const postBoardsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsSchema,
})

export const getBoardsIdBoardHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_display: z.string().exactOptional(),
    actions_format: z.string().default('list').exactOptional(),
    actions_since: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    action_member: z.string().exactOptional(),
    action_member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    action_memberCreator: z.string().exactOptional(),
    action_memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    card_attachments: z.string().exactOptional(),
    card_attachment_fields: z.string().default('all').exactOptional(),
    card_checklists: z.string().default('none').exactOptional(),
    card_stickers: z.string().exactOptional(),
    boardStars: z.string().default('none').exactOptional(),
    labels: z.string().default('none').exactOptional(),
    label_fields: z.string().default('all').exactOptional(),
    labels_limit: z.string().default('50').exactOptional(),
    lists: z.string().default('none').exactOptional(),
    list_fields: z.string().default('all').exactOptional(),
    memberships: z.string().default('none').exactOptional(),
    memberships_member: z.string().exactOptional(),
    memberships_member_fields: z.string().default('fullName and username').exactOptional(),
    members: z.string().default('none').exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, initials, fullName, username and confirmed')
      .exactOptional(),
    membersInvited: z.string().default('none').exactOptional(),
    membersInvited_fields: z
      .string()
      .default('avatarHash, initials, fullName and username')
      .exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    checklist_fields: z.string().default('all').exactOptional(),
    organization: z.string().exactOptional(),
    organization_fields: z.string().default('name and displayName').exactOptional(),
    organization_memberships: z.string().default('none').exactOptional(),
    myPrefs: z.string().exactOptional(),
    fields: z
      .string()
      .default(
        'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
      )
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putBoardsIdBoardHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsSchema,
})

export const getBoardsIdBoardActionsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    format: z.string().default('list').exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    idModels: z.string().exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardBoardStarsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    filter: z.string().default('mine').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postBoardsIdBoardCalendarKeyGenerateHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBoardsIdBoardCardsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    stickers: z.string().exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    limit: z.string().exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    filter: z.string().default('visible').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardCardsFilterHandler = defineHandler({
  param: z.object({ idBoard: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBoardsIdBoardCardsIdCardHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idCard: z.string() }),
  query: z.object({
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_display: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    action_memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, initials, fullName and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checkItemState_fields: z.string().default('all').exactOptional(),
    labels: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    checklist_fields: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardChecklistsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    checkItems: z.string().default('all').exactOptional(),
    checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postBoardsIdBoardChecklistsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsChecklistsSchema,
})

export const putBoardsIdBoardClosedHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsClosedSchema,
})

export const getBoardsIdBoardDeltasHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    tags: z.string(),
    ixLastUpdate: z.string(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putBoardsIdBoardDescHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsDescSchema,
})

export const postBoardsIdBoardEmailKeyGenerateHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putBoardsIdBoardIdOrganizationHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsIdOrganizationSchema,
})

export const putBoardsIdBoardLabelNamesBlueHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesBlueSchema,
})

export const putBoardsIdBoardLabelNamesGreenHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesGreenSchema,
})

export const putBoardsIdBoardLabelNamesOrangeHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesOrangeSchema,
})

export const putBoardsIdBoardLabelNamesPurpleHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesPurpleSchema,
})

export const putBoardsIdBoardLabelNamesRedHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesRedSchema,
})

export const putBoardsIdBoardLabelNamesYellowHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelNamesYellowSchema,
})

export const getBoardsIdBoardLabelsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postBoardsIdBoardLabelsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsLabelsSchema,
})

export const getBoardsIdBoardLabelsIdLabelHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idLabel: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardListsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    filter: z.string().default('open').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postBoardsIdBoardListsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsListsSchema,
})

export const getBoardsIdBoardListsFilterHandler = defineHandler({
  param: z.object({ idBoard: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postBoardsIdBoardMarkAsViewedHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBoardsIdBoardMembersHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('fullName and username').exactOptional(),
    activity: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putBoardsIdBoardMembersHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsMembersSchema,
})

export const getBoardsIdBoardMembersFilterHandler = defineHandler({
  param: z.object({ idBoard: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsMembersSchema,
})

export const deleteBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBoardsIdBoardMembersIdMemberCardsHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idMember: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    board: z.string().exactOptional(),
    board_fields: z
      .string()
      .default('name, desc, closed, idOrganization, pinned, url and prefs')
      .exactOptional(),
    list: z.string().exactOptional(),
    list_fields: z.string().default('all').exactOptional(),
    filter: z.string().default('visible').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardMembersInvitedHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardMembersInvitedFieldHandler = defineHandler({
  param: z.object({ idBoard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getBoardsIdBoardMembershipsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z.string().default('fullName and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idMembership: z.string() }),
  query: z.object({
    member: z.string().exactOptional(),
    member_fields: z.string().default('fullName and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ idBoard: z.string(), idMembership: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsMembershipsSchema,
})

export const getBoardsIdBoardMyPrefsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putBoardsIdBoardMyPrefsEmailPositionHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsEmailPositionSchema,
})

export const putBoardsIdBoardMyPrefsIdEmailListHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsIdEmailListSchema,
})

export const putBoardsIdBoardMyPrefsShowListGuideHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsShowListGuideSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsShowSidebarSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarActivityHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsShowSidebarActivitySchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsShowSidebarBoardActionsSchema,
})

export const putBoardsIdBoardMyPrefsShowSidebarMembersHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MyPrefsShowSidebarMembersSchema,
})

export const putBoardsIdBoardNameHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsNameSchema,
})

export const getBoardsIdBoardOrganizationHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getBoardsIdBoardOrganizationFieldHandler = defineHandler({
  param: z.object({ idBoard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postBoardsIdBoardPowerUpsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsPowerUpsSchema,
})

export const deleteBoardsIdBoardPowerUpsPowerUpHandler = defineHandler({
  param: z.object({ idBoard: z.string(), powerUp: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putBoardsIdBoardPrefsBackgroundHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsBackgroundSchema,
})

export const putBoardsIdBoardPrefsCalendarFeedEnabledHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsCalendarFeedEnabledSchema,
})

export const putBoardsIdBoardPrefsCardAgingHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsCardAgingSchema,
})

export const putBoardsIdBoardPrefsCardCoversHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsCardCoversSchema,
})

export const putBoardsIdBoardPrefsCommentsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsCommentsSchema,
})

export const putBoardsIdBoardPrefsInvitationsHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsInvitationsSchema,
})

export const putBoardsIdBoardPrefsPermissionLevelHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsPermissionLevelSchema,
})

export const putBoardsIdBoardPrefsSelfJoinHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsSelfJoinSchema,
})

export const putBoardsIdBoardPrefsVotingHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsVotingSchema,
})

export const putBoardsIdBoardSubscribedHandler = defineHandler({
  param: z.object({ idBoard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: BoardsSubscribedSchema,
})

export const getBoardsIdBoardFieldHandler = defineHandler({
  param: z.object({ idBoard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postCardsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsSchema,
})

export const getCardsIdCardHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_display: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    action_memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    membersVoted: z.string().exactOptional(),
    memberVoted_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checkItemState_fields: z.string().default('all').exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    checklist_fields: z.string().default('all').exactOptional(),
    board: z.string().exactOptional(),
    board_fields: z
      .string()
      .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
      .exactOptional(),
    list: z.string().exactOptional(),
    list_fields: z.string().default('all').exactOptional(),
    stickers: z.string().exactOptional(),
    sticker_fields: z.string().default('all').exactOptional(),
    fields: z
      .string()
      .default(
        'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
      )
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putCardsIdCardHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsSchema,
})

export const deleteCardsIdCardHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardActionsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('commentCard and updateCard:idList').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    format: z.string().default('list').exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    idModels: z.string().exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postCardsIdCardActionsCommentsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ActionsCommentsSchema,
})

export const putCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: z.object({ idCard: z.string(), idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsActionsCommentsSchema,
})

export const deleteCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: z.object({ idCard: z.string(), idAction: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardAttachmentsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    filter: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postCardsIdCardAttachmentsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsAttachmentsSchema,
})

export const getCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: z.object({ idCard: z.string(), idAttachment: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const deleteCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: z.object({ idCard: z.string(), idAttachment: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardBoardHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getCardsIdCardBoardFieldHandler = defineHandler({
  param: z.object({ idCard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardCheckItemStatesHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklistCurrent: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistIdChecklistCurrentCheckItemSchema,
})

export const postCardsIdCardChecklistIdChecklistCheckItemHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistCheckItemSchema,
})

export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler =
  defineHandler({
    param: z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
    query: z.object({ key: z.string(), token: z.string() }),
  })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistCheckItemNameSchema,
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistCheckItemPosSchema,
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistCheckItemStateSchema,
})

export const getCardsIdCardChecklistsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    checkItems: z.string().default('all').exactOptional(),
    checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postCardsIdCardChecklistsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsChecklistsSchema,
})

export const deleteCardsIdCardChecklistsIdChecklistHandler = defineHandler({
  param: z.object({ idCard: z.string(), idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putCardsIdCardClosedHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsClosedSchema,
})

export const putCardsIdCardDescHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsDescSchema,
})

export const putCardsIdCardDueHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsDueSchema,
})

export const putCardsIdCardIdAttachmentCoverHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdAttachmentCoverSchema,
})

export const putCardsIdCardIdBoardHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdBoardSchema,
})

export const postCardsIdCardIdLabelsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdLabelsSchema,
})

export const deleteCardsIdCardIdLabelsIdLabelHandler = defineHandler({
  param: z.object({ idCard: z.string(), idLabel: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putCardsIdCardIdListHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdListSchema,
})

export const putCardsIdCardIdMembersHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdMembersSchema,
})

export const postCardsIdCardIdMembersHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsIdMembersSchema,
})

export const deleteCardsIdCardIdMembersIdMemberHandler = defineHandler({
  param: z.object({ idCard: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putCardsIdCardLabelsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsLabelsSchema,
})

export const postCardsIdCardLabelsHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsLabelsSchema,
})

export const deleteCardsIdCardLabelsColorHandler = defineHandler({
  param: z.object({ idCard: z.string(), color: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardListHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getCardsIdCardListFieldHandler = defineHandler({
  param: z.object({ idCard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postCardsIdCardMarkAssociatedNotificationsReadHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getCardsIdCardMembersHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getCardsIdCardMembersVotedHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postCardsIdCardMembersVotedHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsMembersVotedSchema,
})

export const deleteCardsIdCardMembersVotedIdMemberHandler = defineHandler({
  param: z.object({ idCard: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putCardsIdCardNameHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsNameSchema,
})

export const putCardsIdCardPosHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsPosSchema,
})

export const getCardsIdCardStickersHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postCardsIdCardStickersHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsStickersSchema,
})

export const getCardsIdCardStickersIdStickerHandler = defineHandler({
  param: z.object({ idCard: z.string(), idSticker: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putCardsIdCardStickersIdStickerHandler = defineHandler({
  param: z.object({ idCard: z.string(), idSticker: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsStickersSchema,
})

export const deleteCardsIdCardStickersIdStickerHandler = defineHandler({
  param: z.object({ idCard: z.string(), idSticker: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putCardsIdCardSubscribedHandler = defineHandler({
  param: z.object({ idCard: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: CardsSubscribedSchema,
})

export const getCardsIdCardFieldHandler = defineHandler({
  param: z.object({ idCard: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postChecklistsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsSchema,
})

export const getChecklistsIdChecklistHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    checkItems: z.string().default('all').exactOptional(),
    checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putChecklistsIdChecklistHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsSchema,
})

export const deleteChecklistsIdChecklistHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getChecklistsIdChecklistBoardHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getChecklistsIdChecklistBoardFieldHandler = defineHandler({
  param: z.object({ idChecklist: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getChecklistsIdChecklistCardsHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    stickers: z.string().exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    limit: z.string().exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    filter: z.string().default('open').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getChecklistsIdChecklistCardsFilterHandler = defineHandler({
  param: z.object({ idChecklist: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('name, nameData, pos and state').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsCheckItemsSchema,
})

export const getChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: z.object({ idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({
    fields: z.string().default('name, nameData, pos and state').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: z.object({ idChecklist: z.string(), idCheckItem: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putChecklistsIdChecklistIdCardHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsIdCardSchema,
})

export const putChecklistsIdChecklistNameHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsNameSchema,
})

export const putChecklistsIdChecklistPosHandler = defineHandler({
  param: z.object({ idChecklist: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ChecklistsPosSchema,
})

export const getChecklistsIdChecklistFieldHandler = defineHandler({
  param: z.object({ idChecklist: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postLabelsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelsSchema,
})

export const getLabelsIdLabelHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putLabelsIdLabelHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelsSchema,
})

export const deleteLabelsIdLabelHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getLabelsIdLabelBoardHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getLabelsIdLabelBoardFieldHandler = defineHandler({
  param: z.object({ idLabel: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putLabelsIdLabelColorHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelsColorSchema,
})

export const putLabelsIdLabelNameHandler = defineHandler({
  param: z.object({ idLabel: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: LabelsNameSchema,
})

export const postListsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsSchema,
})

export const getListsIdListHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    board: z.string().exactOptional(),
    board_fields: z
      .string()
      .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
      .exactOptional(),
    fields: z.string().default('name, closed, idBoard and pos').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putListsIdListHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsSchema,
})

export const getListsIdListActionsHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    format: z.string().default('list').exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    idModels: z.string().exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postListsIdListArchiveAllCardsHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getListsIdListBoardHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getListsIdListBoardFieldHandler = defineHandler({
  param: z.object({ idList: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getListsIdListCardsHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    stickers: z.string().exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    limit: z.string().exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    filter: z.string().default('open').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postListsIdListCardsHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsCardsSchema,
})

export const getListsIdListCardsFilterHandler = defineHandler({
  param: z.object({ idList: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putListsIdListClosedHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsClosedSchema,
})

export const putListsIdListIdBoardHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsIdBoardSchema,
})

export const postListsIdListMoveAllCardsHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsMoveAllCardsSchema,
})

export const putListsIdListNameHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsNameSchema,
})

export const putListsIdListPosHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsPosSchema,
})

export const putListsIdListSubscribedHandler = defineHandler({
  param: z.object({ idList: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: ListsSubscribedSchema,
})

export const getListsIdListFieldHandler = defineHandler({
  param: z.object({ idList: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_display: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    action_since: z.string().exactOptional(),
    action_before: z.string().exactOptional(),
    cards: z.string().default('none').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    card_members: z.string().exactOptional(),
    card_member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    card_attachments: z.string().exactOptional(),
    card_attachment_fields: z.string().default('url and previews').exactOptional(),
    card_stickers: z.string().exactOptional(),
    boards: z.string().exactOptional(),
    board_fields: z.string().default('name, closed, idOrganization and pinned').exactOptional(),
    board_actions: z.string().exactOptional(),
    board_actions_entities: z.string().exactOptional(),
    board_actions_display: z.string().exactOptional(),
    board_actions_format: z.string().default('list').exactOptional(),
    board_actions_since: z.string().exactOptional(),
    board_actions_limit: z.string().default('50').exactOptional(),
    board_action_fields: z.string().default('all').exactOptional(),
    board_lists: z.string().default('none').exactOptional(),
    board_memberships: z.string().default('none').exactOptional(),
    board_organization: z.string().exactOptional(),
    board_organization_fields: z.string().default('name and displayName').exactOptional(),
    boardsInvited: z.string().exactOptional(),
    boardsInvited_fields: z
      .string()
      .default('name, closed, idOrganization and pinned')
      .exactOptional(),
    boardStars: z.string().exactOptional(),
    savedSearches: z.string().exactOptional(),
    organizations: z.string().default('none').exactOptional(),
    organization_fields: z.string().default('all').exactOptional(),
    organization_paid_account: z.string().exactOptional(),
    organizationsInvited: z.string().default('none').exactOptional(),
    organizationsInvited_fields: z.string().default('all').exactOptional(),
    notifications: z.string().exactOptional(),
    notifications_entities: z.string().exactOptional(),
    notifications_display: z.string().exactOptional(),
    notifications_limit: z.string().default('50').exactOptional(),
    notification_fields: z.string().default('all').exactOptional(),
    notification_memberCreator: z.string().exactOptional(),
    notification_memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    notification_before: z.string().exactOptional(),
    notification_since: z.string().exactOptional(),
    tokens: z.string().default('none').exactOptional(),
    paid_account: z.string().exactOptional(),
    boardBackgrounds: z.string().default('none').exactOptional(),
    customBoardBackgrounds: z.string().default('none').exactOptional(),
    customStickers: z.string().default('none').exactOptional(),
    customEmoji: z.string().default('none').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putMembersIdMemberHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSchema,
})

export const getMembersIdMemberActionsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    format: z.string().default('list').exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    idModels: z.string().exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postMembersIdMemberAvatarHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersAvatarSchema,
})

export const putMembersIdMemberAvatarSourceHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersAvatarSourceSchema,
})

export const putMembersIdMemberBioHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBioSchema,
})

export const getMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardBackgroundsSchema,
})

export const getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardBackgroundsSchema,
})

export const deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberBoardStarsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postMembersIdMemberBoardStarsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardStarsSchema,
})

export const getMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardStar: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardStar: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardStarsSchema,
})

export const deleteMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardStar: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardStar: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardStarsIdBoardSchema,
})

export const putMembersIdMemberBoardStarsIdBoardStarPosHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardStar: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersBoardStarsPosSchema,
})

export const getMembersIdMemberBoardsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    actions_format: z.string().default('list').exactOptional(),
    actions_since: z.string().exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    memberships: z.string().default('none').exactOptional(),
    organization: z.string().exactOptional(),
    organization_fields: z.string().default('name and displayName').exactOptional(),
    lists: z.string().default('none').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberBoardsFilterHandler = defineHandler({
  param: z.object({ idMember: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberBoardsInvitedHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberBoardsInvitedFieldHandler = defineHandler({
  param: z.object({ idMember: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberCardsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    stickers: z.string().exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    limit: z.string().exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    filter: z.string().default('visible').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberCardsFilterHandler = defineHandler({
  param: z.object({ idMember: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersCustomBoardBackgroundsSchema,
})

export const getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersCustomBoardBackgroundsSchema,
})

export const deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: z.object({ idMember: z.string(), idBoardBackground: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberCustomEmojiHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postMembersIdMemberCustomEmojiHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersCustomEmojiSchema,
})

export const getMembersIdMemberCustomEmojiIdCustomEmojiHandler = defineHandler({
  param: z.object({ idMember: z.string(), idCustomEmoji: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberCustomStickersHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postMembersIdMemberCustomStickersHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersCustomStickersSchema,
})

export const getMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: z.object({ idMember: z.string(), idCustomSticker: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const deleteMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: z.object({ idMember: z.string(), idCustomSticker: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberDeltasHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    tags: z.string(),
    ixLastUpdate: z.string(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putMembersIdMemberFullNameHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersFullNameSchema,
})

export const putMembersIdMemberInitialsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersInitialsSchema,
})

export const getMembersIdMemberNotificationsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('all').exactOptional(),
    read_filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    page: z.string().default('0').exactOptional(),
    before: z.string().exactOptional(),
    since: z.string().exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberNotificationsFilterHandler = defineHandler({
  param: z.object({ idMember: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postMembersIdMemberOneTimeMessagesDismissedHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersOneTimeMessagesDismissedSchema,
})

export const getMembersIdMemberOrganizationsHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    paid_account: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberOrganizationsFilterHandler = defineHandler({
  param: z.object({ idMember: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getMembersIdMemberOrganizationsInvitedHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getMembersIdMemberOrganizationsInvitedFieldHandler = defineHandler({
  param: z.object({ idMember: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putMembersIdMemberPrefsColorBlindHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsColorBlindSchema,
})

export const putMembersIdMemberPrefsLocaleHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsLocaleSchema,
})

export const putMembersIdMemberPrefsMinutesBetweenSummariesHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsMinutesBetweenSummariesSchema,
})

export const getMembersIdMemberSavedSearchesHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postMembersIdMemberSavedSearchesHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSavedSearchesSchema,
})

export const getMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSavedSearchesSchema,
})

export const deleteMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchNameHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSavedSearchesNameSchema,
})

export const putMembersIdMemberSavedSearchesIdSavedSearchPosHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSavedSearchesPosSchema,
})

export const putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler = defineHandler({
  param: z.object({ idMember: z.string(), idSavedSearch: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersSavedSearchesQuerySchema,
})

export const getMembersIdMemberTokensHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putMembersIdMemberUsernameHandler = defineHandler({
  param: z.object({ idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: MembersUsernameSchema,
})

export const getMembersIdMemberFieldHandler = defineHandler({
  param: z.object({ idMember: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    display: z.string().exactOptional(),
    entities: z.string().exactOptional(),
    fields: z.string().default('all').exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    board: z.string().exactOptional(),
    board_fields: z.string().default('name').exactOptional(),
    list: z.string().exactOptional(),
    card: z.string().exactOptional(),
    card_fields: z.string().default('name').exactOptional(),
    organization: z.string().exactOptional(),
    organization_fields: z.string().default('displayName').exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putNotificationsIdNotificationHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: NotificationsSchema,
})

export const getNotificationsIdNotificationBoardHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationBoardFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationCardHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationCardFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationDisplayHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationEntitiesHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationListHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationListFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationMemberHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationMemberFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationMemberCreatorHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationMemberCreatorFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getNotificationsIdNotificationOrganizationHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getNotificationsIdNotificationOrganizationFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putNotificationsIdNotificationUnreadHandler = defineHandler({
  param: z.object({ idNotification: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: NotificationsUnreadSchema,
})

export const getNotificationsIdNotificationFieldHandler = defineHandler({
  param: z.object({ idNotification: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postOrganizationsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsSchema,
})

export const getOrganizationsIdOrgHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_display: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    memberships: z.string().default('none').exactOptional(),
    memberships_member: z.string().exactOptional(),
    memberships_member_fields: z.string().default('fullName and username').exactOptional(),
    members: z.string().default('none').exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials, username and confirmed')
      .exactOptional(),
    member_activity: z.string().exactOptional(),
    membersInvited: z.string().default('none').exactOptional(),
    membersInvited_fields: z
      .string()
      .default('avatarHash, initials, fullName and username')
      .exactOptional(),
    boards: z.string().default('none').exactOptional(),
    board_fields: z.string().default('all').exactOptional(),
    board_actions: z.string().exactOptional(),
    board_actions_entities: z.string().exactOptional(),
    board_actions_display: z.string().exactOptional(),
    board_actions_format: z.string().default('list').exactOptional(),
    board_actions_since: z.string().exactOptional(),
    board_actions_limit: z.string().default('50').exactOptional(),
    board_action_fields: z.string().default('all').exactOptional(),
    board_lists: z.string().default('none').exactOptional(),
    paid_account: z.string().exactOptional(),
    fields: z
      .string()
      .default('name, displayName, desc, descData, url, website, logoHash, products and powerUps')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putOrganizationsIdOrgHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsSchema,
})

export const deleteOrganizationsIdOrgHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getOrganizationsIdOrgActionsHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    entities: z.string().exactOptional(),
    display: z.string().exactOptional(),
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z.string().default('50').exactOptional(),
    format: z.string().default('list').exactOptional(),
    since: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page: z.string().default('0').exactOptional(),
    idModels: z.string().exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    memberCreator: z.string().exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getOrganizationsIdOrgBoardsHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    actions: z.string().exactOptional(),
    actions_entities: z.string().exactOptional(),
    actions_limit: z.string().default('50').exactOptional(),
    actions_format: z.string().default('list').exactOptional(),
    actions_since: z.string().exactOptional(),
    action_fields: z.string().default('all').exactOptional(),
    memberships: z.string().default('none').exactOptional(),
    organization: z.string().exactOptional(),
    organization_fields: z.string().default('name and displayName').exactOptional(),
    lists: z.string().default('none').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getOrganizationsIdOrgBoardsFilterHandler = defineHandler({
  param: z.object({ idOrg: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getOrganizationsIdOrgDeltasHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    tags: z.string(),
    ixLastUpdate: z.string(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putOrganizationsIdOrgDescHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsDescSchema,
})

export const putOrganizationsIdOrgDisplayNameHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsDisplayNameSchema,
})

export const postOrganizationsIdOrgLogoHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsLogoSchema,
})

export const deleteOrganizationsIdOrgLogoHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getOrganizationsIdOrgMembersHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    fields: z.string().default('fullName and username').exactOptional(),
    activity: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putOrganizationsIdOrgMembersHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsMembersSchema,
})

export const getOrganizationsIdOrgMembersFilterHandler = defineHandler({
  param: z.object({ idOrg: z.string(), filter: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsMembersSchema,
})

export const deleteOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const deleteOrganizationsIdOrgMembersIdMemberAllHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getOrganizationsIdOrgMembersIdMemberCardsHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMember: z.string() }),
  query: z.object({
    actions: z.string().exactOptional(),
    attachments: z.string().exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    members: z.string().exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials and username')
      .exactOptional(),
    checkItemStates: z.string().exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    board: z.string().exactOptional(),
    board_fields: z
      .string()
      .default('name, desc, closed, idOrganization, pinned, url and prefs')
      .exactOptional(),
    list: z.string().exactOptional(),
    list_fields: z.string().default('all').exactOptional(),
    filter: z.string().default('visible').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putOrganizationsIdOrgMembersIdMemberDeactivatedHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMember: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsMembersDeactivatedSchema,
})

export const getOrganizationsIdOrgMembersInvitedHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getOrganizationsIdOrgMembersInvitedFieldHandler = defineHandler({
  param: z.object({ idOrg: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getOrganizationsIdOrgMembershipsHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({
    filter: z.string().default('all').exactOptional(),
    member: z.string().exactOptional(),
    member_fields: z.string().default('fullName and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMembership: z.string() }),
  query: z.object({
    member: z.string().exactOptional(),
    member_fields: z.string().default('fullName and username').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const putOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ idOrg: z.string(), idMembership: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsMembershipsSchema,
})

export const putOrganizationsIdOrgNameHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsNameSchema,
})

export const putOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsAssociatedDomainSchema,
})

export const deleteOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsBoardVisibilityRestrictSchema,
})

export const putOrganizationsIdOrgPrefsExternalMembersDisabledHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsExternalMembersDisabledSchema,
})

export const putOrganizationsIdOrgPrefsGoogleAppsVersionHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsGoogleAppsVersionSchema,
})

export const putOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsOrgInviteRestrictSchema,
})

export const deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ value: z.string(), key: z.string(), token: z.string() }),
})

export const putOrganizationsIdOrgPrefsPermissionLevelHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: PrefsPermissionLevelSchema,
})

export const putOrganizationsIdOrgWebsiteHandler = defineHandler({
  param: z.object({ idOrg: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: OrganizationsWebsiteSchema,
})

export const getOrganizationsIdOrgFieldHandler = defineHandler({
  param: z.object({ idOrg: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string(),
    idBoards: z.string().default('mine').exactOptional(),
    idOrganizations: z.string(),
    idCards: z.string().exactOptional(),
    modelTypes: z.string().default('all').exactOptional(),
    board_fields: z.string().default('name and idOrganization').exactOptional(),
    boards_limit: z.string().default('10').exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    cards_limit: z.string().default('10').exactOptional(),
    cards_page: z.string().default('0').exactOptional(),
    card_board: z.string().exactOptional(),
    card_list: z.string().exactOptional(),
    card_members: z.string().exactOptional(),
    card_stickers: z.string().exactOptional(),
    card_attachments: z.string().exactOptional(),
    organization_fields: z.string().default('name and displayName').exactOptional(),
    organizations_limit: z.string().default('10').exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash, fullName, initials, username and confirmed')
      .exactOptional(),
    members_limit: z.string().default('10').exactOptional(),
    partial: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getSearchMembersHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z.string().default('8').exactOptional(),
    idBoard: z.string().exactOptional(),
    idOrganization: z.string().exactOptional(),
    onlyOrgMembers: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const postSessionsHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: SessionsSchema,
})

export const getSessionsSocketHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putSessionsIdSessionHandler = defineHandler({
  param: z.object({ idSession: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: SessionsSchema,
})

export const putSessionsIdSessionStatusHandler = defineHandler({
  param: z.object({ idSession: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: SessionsStatusSchema,
})

export const getTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    webhooks: z.string().exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const deleteTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getTokensTokenMemberHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    key: z.string(),
    token: z.string(),
  }),
})

export const getTokensTokenMemberFieldHandler = defineHandler({
  param: z.object({ token: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putTokensTokenWebhooksHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: TokensWebhooksSchema,
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: TokensWebhooksSchema,
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ token: z.string(), idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ token: z.string(), idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getTokensTokenFieldHandler = defineHandler({
  param: z.object({ token: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const getTypesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const postWebhooksHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksSchema,
})

export const putWebhooksIndexHandler = defineHandler({
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksSchema,
})

export const getWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksSchema,
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})

export const putWebhooksIdWebhookActiveHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksActiveSchema,
})

export const putWebhooksIdWebhookCallbackURLHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksCallbackURLSchema,
})

export const putWebhooksIdWebhookDescriptionHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksDescriptionSchema,
})

export const putWebhooksIdWebhookIdModelHandler = defineHandler({
  param: z.object({ idWebhook: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
  json: WebhooksIdModelSchema,
})

export const getWebhooksIdWebhookFieldHandler = defineHandler({
  param: z.object({ idWebhook: z.string(), field: z.string() }),
  query: z.object({ key: z.string(), token: z.string() }),
})
