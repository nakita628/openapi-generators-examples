import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ActionsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const ActionsCommentsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type ActionsComments = Schema.Schema.Type<typeof ActionsCommentsSchema>

export const ActionsTextSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type ActionsText = Schema.Schema.Type<typeof ActionsTextSchema>

export const BoardsSchema = Schema.Struct({
  closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  idBoardSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the board to copy into the new board' }),
  ),
  idOrganization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id or name of the organization to add the board to.',
    }),
  ),
  keepFromSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Components of the source board to copy.' }),
  ),
  'labelNames/blue': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/green': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/orange': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/purple': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/red': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'labelNames/yellow': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  powerUps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
    }),
  ),
  'prefs/background': Schema.optionalKey(
    Schema.String.annotate({
      description: 'A standard background name, or the id of a custom background',
    }),
  ),
  'prefs/calendarFeedEnabled': Schema.optionalKey(
    Schema.String.annotate({ description: ' true or false' }),
  ),
  'prefs/cardAging': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: pirate or regular' }),
  ),
  'prefs/cardCovers': Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  'prefs/comments': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  'prefs/invitations': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admins or members' }),
  ),
  'prefs/permissionLevel': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: org, private or public' }),
  ),
  'prefs/selfJoin': Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  'prefs/voting': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  prefs_background: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  prefs_cardAging: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: pirate or regular' }),
  ),
  prefs_cardCovers: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  prefs_comments: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  prefs_invitations: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admins or members' }),
  ),
  prefs_permissionLevel: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: org, private or public' }),
  ),
  prefs_selfJoin: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  prefs_voting: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
  subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type Boards = Schema.Schema.Type<typeof BoardsSchema>

export const BoardsChecklistsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type BoardsChecklists = Schema.Schema.Type<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type BoardsClosed = Schema.Schema.Type<typeof BoardsClosedSchema>

export const BoardsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type BoardsDesc = Schema.Schema.Type<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type BoardsIdOrganization = Schema.Schema.Type<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type BoardsLabels = Schema.Schema.Type<typeof BoardsLabelsSchema>

export const BoardsListsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type BoardsLists = Schema.Schema.Type<typeof BoardsListsSchema>

export const BoardsMembersSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
  ),
})

export type BoardsMembers = Schema.Schema.Type<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = Schema.Struct({
  member_fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
  ),
})

export type BoardsMemberships = Schema.Schema.Type<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type BoardsName = Schema.Schema.Type<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: calendar, cardAging, recap or voting' }),
  ),
})

export type BoardsPowerUps = Schema.Schema.Type<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type BoardsSubscribed = Schema.Schema.Type<typeof BoardsSubscribedSchema>

export const CardsSchema = Schema.Struct({
  closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  due: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
  fileSource: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  idAttachmentCover: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    }),
  ),
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board the card should be moved to' }),
  ),
  idCardSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the card to copy into a new card.' }),
  ),
  idLabels: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma-separated list of objectIds, 24-character hex strings',
    }),
  ),
  idList: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the list that the card should be added to' }),
  ),
  idMembers: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma-separated list of objectIds, 24-character hex strings',
    }),
  ),
  keepFromSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Properties of the card to copy over from the source.' }),
  ),
  labels: Schema.optionalKey(
    Schema.String.annotate({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
    }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
  subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  urlSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL starting with http:// or https:// or null' }),
  ),
})

export type Cards = Schema.Schema.Type<typeof CardsSchema>

export const CardsActionsCommentsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type CardsActionsComments = Schema.Schema.Type<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 256' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 256' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL starting with http:// or https:// or null' }),
  ),
})

export type CardsAttachments = Schema.Schema.Type<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type CardsChecklistCheckItem = Schema.Schema.Type<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type CardsChecklistCheckItemName = Schema.Schema.Type<
  typeof CardsChecklistCheckItemNameSchema
>

export const CardsChecklistCheckItemPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type CardsChecklistCheckItemPos = Schema.Schema.Type<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: complete, false, incomplete or true' }),
  ),
})

export type CardsChecklistCheckItemState = Schema.Schema.Type<
  typeof CardsChecklistCheckItemStateSchema
>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = Schema.Struct({
  idChecklist: Schema.optionalKey(Schema.String.annotate({ description: 'An id, or null' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: complete, false, incomplete or true' }),
  ),
})

export type CardsChecklistIdChecklistCurrentCheckItem = Schema.Schema.Type<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = Schema.Struct({
  idChecklistSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the source checklist to copy into a new checklist.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the checklist to add to the card, or null to create a new one.',
    }),
  ),
})

export type CardsChecklists = Schema.Schema.Type<typeof CardsChecklistsSchema>

export const CardsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type CardsClosed = Schema.Schema.Type<typeof CardsClosedSchema>

export const CardsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type CardsDesc = Schema.Schema.Type<typeof CardsDescSchema>

export const CardsDueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
})

export type CardsDue = Schema.Schema.Type<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    }),
  ),
})

export type CardsIdAttachmentCover = Schema.Schema.Type<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = Schema.Struct({
  idList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'id of the list that the card should be moved to on the new board',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board the card should be moved to' }),
  ),
})

export type CardsIdBoard = Schema.Schema.Type<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the label to add' })),
})

export type CardsIdLabels = Schema.Schema.Type<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the list the card should be moved to' }),
  ),
})

export type CardsIdList = Schema.Schema.Type<typeof CardsIdListSchema>

export const CardsIdMembersSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the member to add to the card' }),
  ),
})

export type CardsIdMembers = Schema.Schema.Type<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
})

export type CardsLabels = Schema.Schema.Type<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the member to vote &#39;yes&#39; on the card',
    }),
  ),
})

export type CardsMembersVoted = Schema.Schema.Type<typeof CardsMembersVotedSchema>

export const CardsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type CardsName = Schema.Schema.Type<typeof CardsNameSchema>

export const CardsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type CardsPos = Schema.Schema.Type<typeof CardsPosSchema>

export const CardsStickersSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  left: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
  rotate: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
  top: Schema.optionalKey(Schema.String.annotate({ description: 'undefined' })),
  zIndex: Schema.optionalKey(
    Schema.String.annotate({ description: 'Valid Z values for stickers, must be an integer' }),
  ),
})

export type CardsStickers = Schema.Schema.Type<typeof CardsStickersSchema>

export const CardsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type CardsSubscribed = Schema.Schema.Type<typeof CardsSubscribedSchema>

export const ChecklistsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({
      description: 'id of the board that the checklist should be added to',
    }),
  ),
  idCard: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the card that the checklist should be added to' }),
  ),
  idChecklistSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the source checklist to copy into a new checklist.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type Checklists = Schema.Schema.Type<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = Schema.Struct({
  checked: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type ChecklistsCheckItems = Schema.Schema.Type<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the card that the checklist is on' }),
  ),
})

export type ChecklistsIdCard = Schema.Schema.Type<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type ChecklistsName = Schema.Schema.Type<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type ChecklistsPos = Schema.Schema.Type<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesBlue = Schema.Schema.Type<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesGreen = Schema.Schema.Type<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesOrange = Schema.Schema.Type<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesPurple = Schema.Schema.Type<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesRed = Schema.Schema.Type<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelNamesYellow = Schema.Schema.Type<typeof LabelNamesYellowSchema>

export const LabelsSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
  idBoard: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const LabelsColorSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
})

export type LabelsColor = Schema.Schema.Type<typeof LabelsColorSchema>

export const LabelsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type LabelsName = Schema.Schema.Type<typeof LabelsNameSchema>

export const ListsSchema = Schema.Struct({
  closed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board that the list should be added to' }),
  ),
  idListSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the list to copy into a new list.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
  subscribed: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type Lists = Schema.Schema.Type<typeof ListsSchema>

export const ListsCardsSchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  due: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
  idMembers: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A comma-separated list of objectIds, 24-character hex strings',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.String.annotate({
      description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type ListsCards = Schema.Schema.Type<typeof ListsCardsSchema>

export const ListsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type ListsClosed = Schema.Schema.Type<typeof ListsClosedSchema>

export const ListsIdBoardSchema = Schema.Struct({
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'position of the list on the new board' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board the list should be moved to' }),
  ),
})

export type ListsIdBoard = Schema.Schema.Type<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board that the cards should be moved to' }),
  ),
})

export type ListsMoveAllCards = Schema.Schema.Type<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type ListsName = Schema.Schema.Type<typeof ListsNameSchema>

export const ListsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type ListsPos = Schema.Schema.Type<typeof ListsPosSchema>

export const ListsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type ListsSubscribed = Schema.Schema.Type<typeof ListsSubscribedSchema>

export const MembersSchema = Schema.Struct({
  avatarSource: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: gravatar, none or upload' }),
  ),
  bio: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  initials: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
    }),
  ),
  'prefs/colorBlind': Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  'prefs/locale': Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 255' }),
  ),
  'prefs/minutesBetweenSummaries': Schema.optionalKey(
    Schema.String.annotate({ description: '-1 (disabled), 1 or 60' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const MembersAvatarSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
})

export type MembersAvatar = Schema.Schema.Type<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: gravatar, none or upload' }),
  ),
})

export type MembersAvatarSource = Schema.Schema.Type<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type MembersBio = Schema.Schema.Type<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MembersBoardBackgrounds = Schema.Schema.Type<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the board to star' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type MembersBoardStars = Schema.Schema.Type<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
})

export type MembersBoardStarsIdBoard = Schema.Schema.Type<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type MembersBoardStarsPos = Schema.Schema.Type<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MembersCustomBoardBackgrounds = Schema.Schema.Type<
  typeof MembersCustomBoardBackgroundsSchema
>

export const MembersCustomEmojiSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 2 to 64' }),
  ),
})

export type MembersCustomEmoji = Schema.Schema.Type<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
})

export type MembersCustomStickers = Schema.Schema.Type<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
})

export type MembersFullName = Schema.Schema.Type<typeof MembersFullNameSchema>

export const MembersInitialsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
    }),
  ),
})

export type MembersInitials = Schema.Schema.Type<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Type of message dismissed' })),
})

export type MembersOneTimeMessagesDismissed = Schema.Schema.Type<
  typeof MembersOneTimeMessagesDismissedSchema
>

export const MembersSavedSearchesSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A non-empty string with at least one non-space character',
    }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type MembersSavedSearches = Schema.Schema.Type<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A non-empty string with at least one non-space character',
    }),
  ),
})

export type MembersSavedSearchesName = Schema.Schema.Type<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
})

export type MembersSavedSearchesPos = Schema.Schema.Type<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
})

export type MembersSavedSearchesQuery = Schema.Schema.Type<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export type MembersUsername = Schema.Schema.Type<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: bottom or top' })),
})

export type MyPrefsEmailPosition = Schema.Schema.Type<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
})

export type MyPrefsIdEmailList = Schema.Schema.Type<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MyPrefsShowListGuide = Schema.Schema.Type<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MyPrefsShowSidebar = Schema.Schema.Type<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MyPrefsShowSidebarActivity = Schema.Schema.Type<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MyPrefsShowSidebarBoardActions = Schema.Schema.Type<
  typeof MyPrefsShowSidebarBoardActionsSchema
>

export const MyPrefsShowSidebarMembersSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type MyPrefsShowSidebarMembers = Schema.Schema.Type<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = Schema.Struct({
  unread: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const NotificationsUnreadSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type NotificationsUnread = Schema.Schema.Type<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  'prefs/associatedDomain': Schema.optionalKey(
    Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
  ),
  'prefs/boardVisibilityRestrict/org': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, none or org' }),
  ),
  'prefs/boardVisibilityRestrict/private': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, none or org' }),
  ),
  'prefs/boardVisibilityRestrict/public': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, none or org' }),
  ),
  'prefs/externalMembersDisabled': Schema.optionalKey(
    Schema.String.annotate({ description: ' true or false' }),
  ),
  'prefs/googleAppsVersion': Schema.optionalKey(
    Schema.String.annotate({ description: 'a number from 1 to 2' }),
  ),
  'prefs/orgInviteRestrict': Schema.optionalKey(
    Schema.String.annotate({ description: 'An email address with optional expansion tokens' }),
  ),
  'prefs/permissionLevel': Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: private or public' }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL starting with http:// or https:// or null' }),
  ),
})

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const OrganizationsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type OrganizationsDesc = Schema.Schema.Type<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
})

export type OrganizationsDisplayName = Schema.Schema.Type<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
})

export type OrganizationsLogo = Schema.Schema.Type<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'An email address' })),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
  ),
})

export type OrganizationsMembers = Schema.Schema.Type<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type OrganizationsMembersDeactivated = Schema.Schema.Type<
  typeof OrganizationsMembersDeactivatedSchema
>

export const OrganizationsMembershipsSchema = Schema.Struct({
  member_fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: admin, normal or observer' }),
  ),
})

export type OrganizationsMemberships = Schema.Schema.Type<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
})

export type OrganizationsName = Schema.Schema.Type<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL starting with http:// or https:// or null' }),
  ),
})

export type OrganizationsWebsite = Schema.Schema.Type<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
  ),
})

export type PrefsAssociatedDomain = Schema.Schema.Type<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A standard background name, or the id of a custom background',
    }),
  ),
})

export type PrefsBackground = Schema.Schema.Type<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: admin, none or org' })),
})

export type PrefsBoardVisibilityRestrict = Schema.Schema.Type<
  typeof PrefsBoardVisibilityRestrictSchema
>

export const PrefsCalendarFeedEnabledSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type PrefsCalendarFeedEnabled = Schema.Schema.Type<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: pirate or regular' })),
})

export type PrefsCardAging = Schema.Schema.Type<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type PrefsCardCovers = Schema.Schema.Type<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type PrefsColorBlind = Schema.Schema.Type<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
})

export type PrefsComments = Schema.Schema.Type<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type PrefsExternalMembersDisabled = Schema.Schema.Type<
  typeof PrefsExternalMembersDisabledSchema
>

export const PrefsGoogleAppsVersionSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'a number from 1 to 2' })),
})

export type PrefsGoogleAppsVersion = Schema.Schema.Type<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: admins or members' })),
})

export type PrefsInvitations = Schema.Schema.Type<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 255' }),
  ),
})

export type PrefsLocale = Schema.Schema.Type<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: '-1 (disabled), 1 or 60' })),
})

export type PrefsMinutesBetweenSummaries = Schema.Schema.Type<
  typeof PrefsMinutesBetweenSummariesSchema
>

export const PrefsOrgInviteRestrictSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'An email address with optional expansion tokens' }),
  ),
})

export type PrefsOrgInviteRestrict = Schema.Schema.Type<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: private or public' })),
})

export type PrefsPermissionLevel = Schema.Schema.Type<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type PrefsSelfJoin = Schema.Schema.Type<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
})

export type PrefsVoting = Schema.Schema.Type<typeof PrefsVotingSchema>

export const SessionsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
  ),
})

export type Sessions = Schema.Schema.Type<typeof SessionsSchema>

export const SessionsStatusSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
  ),
})

export type SessionsStatus = Schema.Schema.Type<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = Schema.Struct({
  callbackURL: Schema.optionalKey(
    Schema.String.annotate({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  idModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the model to be monitored' }),
  ),
})

export type TokensWebhooks = Schema.Schema.Type<typeof TokensWebhooksSchema>

export const WebhooksSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  callbackURL: Schema.optionalKey(
    Schema.String.annotate({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
  idModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the model that should be hooked' }),
  ),
})

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const WebhooksActiveSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
})

export type WebhooksActive = Schema.Schema.Type<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
})

export type WebhooksCallbackURL = Schema.Schema.Type<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
})

export type WebhooksDescription = Schema.Schema.Type<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the model to be monitored' }),
  ),
})

export type WebhooksIdModel = Schema.Schema.Type<typeof WebhooksIdModelSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display: Schema.optionalKey(Schema.String),
      entities: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putActionsIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ActionsSchema),
})

export const deleteActionsIdActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionCardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionDisplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionListFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionMemberFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionMemberCreatorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionMemberCreatorFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getActionsIdActionOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getActionsIdActionOrganizationFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putActionsIdActionTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ActionsTextSchema),
})

export const getActionsIdActionFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idAction: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ urls: Schema.String, key: Schema.String, token: Schema.String }),
  ),
})

export const postBoardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsSchema),
})

export const getBoardsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_display: Schema.optionalKey(Schema.String),
      actions_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      actions_since: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      action_member: Schema.optionalKey(Schema.String),
      action_member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      action_memberCreator: Schema.optionalKey(Schema.String),
      action_memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      card_attachments: Schema.optionalKey(Schema.String),
      card_attachment_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      card_checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_stickers: Schema.optionalKey(Schema.String),
      boardStars: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      label_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      labels_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      memberships_member: Schema.optionalKey(Schema.String),
      memberships_member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, initials, fullName, username and confirmed'),
        ),
      ),
      membersInvited: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      membersInvited_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, initials, fullName and username'),
        ),
      ),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      checklist_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      organization: Schema.optionalKey(Schema.String),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
      ),
      organization_memberships: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      myPrefs: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
          ),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putBoardsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsSchema),
})

export const getBoardsIdBoardActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      idModels: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postBoardsIdBoardCalendarKeyGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBoardsIdBoardCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      stickers: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      limit: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardCardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBoardsIdBoardCardsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idCard: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_display: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      action_memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, initials, fullName and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checkItemState_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      labels: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      checklist_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItem_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
      ),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postBoardsIdBoardChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsChecklistsSchema),
})

export const putBoardsIdBoardClosedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsClosedSchema),
})

export const getBoardsIdBoardDeltasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.String,
      ixLastUpdate: Schema.String,
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putBoardsIdBoardDescHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsDescSchema),
})

export const postBoardsIdBoardEmailKeyGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putBoardsIdBoardIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsIdOrganizationSchema),
})

export const putBoardsIdBoardLabelNamesBlueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesBlueSchema),
})

export const putBoardsIdBoardLabelNamesGreenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesGreenSchema),
})

export const putBoardsIdBoardLabelNamesOrangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesOrangeSchema),
})

export const putBoardsIdBoardLabelNamesPurpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesPurpleSchema),
})

export const putBoardsIdBoardLabelNamesRedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesRedSchema),
})

export const putBoardsIdBoardLabelNamesYellowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelNamesYellowSchema),
})

export const getBoardsIdBoardLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postBoardsIdBoardLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsLabelsSchema),
})

export const getBoardsIdBoardLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idLabel: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postBoardsIdBoardListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsListsSchema),
})

export const getBoardsIdBoardListsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postBoardsIdBoardMarkAsViewedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBoardsIdBoardMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      activity: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putBoardsIdBoardMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsMembersSchema),
})

export const getBoardsIdBoardMembersFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsMembersSchema),
})

export const deleteBoardsIdBoardMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBoardsIdBoardMembersIdMemberCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      board: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
        ),
      ),
      list: Schema.optionalKey(Schema.String),
      list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardMembersInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardMembersInvitedFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getBoardsIdBoardMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idMembership: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putBoardsIdBoardMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, idMembership: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsMembershipsSchema),
})

export const getBoardsIdBoardMyPrefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putBoardsIdBoardMyPrefsEmailPositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsEmailPositionSchema),
})

export const putBoardsIdBoardMyPrefsIdEmailListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsIdEmailListSchema),
})

export const putBoardsIdBoardMyPrefsShowListGuideHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsShowListGuideSchema),
})

export const putBoardsIdBoardMyPrefsShowSidebarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsShowSidebarSchema),
})

export const putBoardsIdBoardMyPrefsShowSidebarActivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsShowSidebarActivitySchema),
})

export const putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsShowSidebarBoardActionsSchema),
})

export const putBoardsIdBoardMyPrefsShowSidebarMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MyPrefsShowSidebarMembersSchema),
})

export const putBoardsIdBoardNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsNameSchema),
})

export const getBoardsIdBoardOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getBoardsIdBoardOrganizationFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postBoardsIdBoardPowerUpsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsPowerUpsSchema),
})

export const deleteBoardsIdBoardPowerUpsPowerUpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: Schema.String, powerUp: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putBoardsIdBoardPrefsBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsBackgroundSchema),
})

export const putBoardsIdBoardPrefsCalendarFeedEnabledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsCalendarFeedEnabledSchema),
})

export const putBoardsIdBoardPrefsCardAgingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsCardAgingSchema),
})

export const putBoardsIdBoardPrefsCardCoversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsCardCoversSchema),
})

export const putBoardsIdBoardPrefsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsCommentsSchema),
})

export const putBoardsIdBoardPrefsInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsInvitationsSchema),
})

export const putBoardsIdBoardPrefsPermissionLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsPermissionLevelSchema),
})

export const putBoardsIdBoardPrefsSelfJoinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsSelfJoinSchema),
})

export const putBoardsIdBoardPrefsVotingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsVotingSchema),
})

export const putBoardsIdBoardSubscribedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(BoardsSubscribedSchema),
})

export const getBoardsIdBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsSchema),
})

export const getCardsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_display: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      action_memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      membersVoted: Schema.optionalKey(Schema.String),
      memberVoted_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checkItemState_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      checklist_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
        ),
      ),
      list: Schema.optionalKey(Schema.String),
      list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      stickers: Schema.optionalKey(Schema.String),
      sticker_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
          ),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putCardsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsSchema),
})

export const deleteCardsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('commentCard and updateCard:idList')),
      ),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      idModels: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postCardsIdCardActionsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ActionsCommentsSchema),
})

export const putCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idAction: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsActionsCommentsSchema),
})

export const deleteCardsIdCardActionsIdActionCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idAction: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postCardsIdCardAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsAttachmentsSchema),
})

export const getCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idAttachment: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const deleteCardsIdCardAttachmentsIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idAttachment: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getCardsIdCardBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardCheckItemStatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: Schema.String,
      idChecklistCurrent: Schema.String,
      idCheckItem: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistIdChecklistCurrentCheckItemSchema),
})

export const postCardsIdCardChecklistIdChecklistCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idChecklist: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistCheckItemSchema),
})

export const deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: Schema.String,
      idChecklist: Schema.String,
      idCheckItem: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCardHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        idCard: Schema.String,
        idChecklist: Schema.String,
        idCheckItem: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  })

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: Schema.String,
      idChecklist: Schema.String,
      idCheckItem: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistCheckItemNameSchema),
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: Schema.String,
      idChecklist: Schema.String,
      idCheckItem: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistCheckItemPosSchema),
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: Schema.String,
      idChecklist: Schema.String,
      idCheckItem: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistCheckItemStateSchema),
})

export const getCardsIdCardChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItem_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
      ),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postCardsIdCardChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsChecklistsSchema),
})

export const deleteCardsIdCardChecklistsIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idChecklist: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putCardsIdCardClosedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsClosedSchema),
})

export const putCardsIdCardDescHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsDescSchema),
})

export const putCardsIdCardDueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsDueSchema),
})

export const putCardsIdCardIdAttachmentCoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdAttachmentCoverSchema),
})

export const putCardsIdCardIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdBoardSchema),
})

export const postCardsIdCardIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdLabelsSchema),
})

export const deleteCardsIdCardIdLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idLabel: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putCardsIdCardIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdListSchema),
})

export const putCardsIdCardIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdMembersSchema),
})

export const postCardsIdCardIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsIdMembersSchema),
})

export const deleteCardsIdCardIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putCardsIdCardLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsLabelsSchema),
})

export const postCardsIdCardLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsLabelsSchema),
})

export const deleteCardsIdCardLabelsColorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, color: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getCardsIdCardListFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postCardsIdCardMarkAssociatedNotificationsReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getCardsIdCardMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getCardsIdCardMembersVotedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postCardsIdCardMembersVotedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsMembersVotedSchema),
})

export const deleteCardsIdCardMembersVotedIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putCardsIdCardNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsNameSchema),
})

export const putCardsIdCardPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsPosSchema),
})

export const getCardsIdCardStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postCardsIdCardStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsStickersSchema),
})

export const getCardsIdCardStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idSticker: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putCardsIdCardStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idSticker: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsStickersSchema),
})

export const deleteCardsIdCardStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: Schema.String, idSticker: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putCardsIdCardSubscribedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(CardsSubscribedSchema),
})

export const getCardsIdCardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idCard: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postChecklistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsSchema),
})

export const getChecklistsIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      checkItem_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
      ),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putChecklistsIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsSchema),
})

export const deleteChecklistsIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getChecklistsIdChecklistBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getChecklistsIdChecklistBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getChecklistsIdChecklistCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      stickers: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      limit: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getChecklistsIdChecklistCardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idChecklist: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postChecklistsIdChecklistCheckItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsCheckItemsSchema),
})

export const getChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const deleteChecklistsIdChecklistCheckItemsIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idChecklist: Schema.String, idCheckItem: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putChecklistsIdChecklistIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsIdCardSchema),
})

export const putChecklistsIdChecklistNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsNameSchema),
})

export const putChecklistsIdChecklistPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idChecklist: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ChecklistsPosSchema),
})

export const getChecklistsIdChecklistFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idChecklist: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelsSchema),
})

export const getLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelsSchema),
})

export const deleteLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getLabelsIdLabelBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getLabelsIdLabelBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putLabelsIdLabelColorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelsColorSchema),
})

export const putLabelsIdLabelNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idLabel: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(LabelsNameSchema),
})

export const postListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsSchema),
})

export const getListsIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
        ),
      ),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, closed, idBoard and pos')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putListsIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsSchema),
})

export const getListsIdListActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      idModels: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postListsIdListArchiveAllCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getListsIdListBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getListsIdListBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getListsIdListCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      stickers: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      limit: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postListsIdListCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsCardsSchema),
})

export const getListsIdListCardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, filter: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putListsIdListClosedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsClosedSchema),
})

export const putListsIdListIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsIdBoardSchema),
})

export const postListsIdListMoveAllCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsMoveAllCardsSchema),
})

export const putListsIdListNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsNameSchema),
})

export const putListsIdListPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsPosSchema),
})

export const putListsIdListSubscribedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(ListsSubscribedSchema),
})

export const getListsIdListFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_display: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      action_since: Schema.optionalKey(Schema.String),
      action_before: Schema.optionalKey(Schema.String),
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      card_members: Schema.optionalKey(Schema.String),
      card_member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      card_attachments: Schema.optionalKey(Schema.String),
      card_attachment_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('url and previews')),
      ),
      card_stickers: Schema.optionalKey(Schema.String),
      boards: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, closed, idOrganization and pinned')),
      ),
      board_actions: Schema.optionalKey(Schema.String),
      board_actions_entities: Schema.optionalKey(Schema.String),
      board_actions_display: Schema.optionalKey(Schema.String),
      board_actions_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('list')),
      ),
      board_actions_since: Schema.optionalKey(Schema.String),
      board_actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      board_action_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      board_lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      board_memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      board_organization: Schema.optionalKey(Schema.String),
      board_organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
      ),
      boardsInvited: Schema.optionalKey(Schema.String),
      boardsInvited_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name, closed, idOrganization and pinned')),
      ),
      boardStars: Schema.optionalKey(Schema.String),
      savedSearches: Schema.optionalKey(Schema.String),
      organizations: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      organization_paid_account: Schema.optionalKey(Schema.String),
      organizationsInvited: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      organizationsInvited_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      notifications: Schema.optionalKey(Schema.String),
      notifications_entities: Schema.optionalKey(Schema.String),
      notifications_display: Schema.optionalKey(Schema.String),
      notifications_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      notification_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      notification_memberCreator: Schema.optionalKey(Schema.String),
      notification_memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      notification_before: Schema.optionalKey(Schema.String),
      notification_since: Schema.optionalKey(Schema.String),
      tokens: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      paid_account: Schema.optionalKey(Schema.String),
      boardBackgrounds: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      customBoardBackgrounds: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      customStickers: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      customEmoji: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSchema),
})

export const getMembersIdMemberActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      idModels: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postMembersIdMemberAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersAvatarSchema),
})

export const putMembersIdMemberAvatarSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersAvatarSourceSchema),
})

export const putMembersIdMemberBioHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBioSchema),
})

export const getMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postMembersIdMemberBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardBackgroundsSchema),
})

export const getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardBackgroundsSchema),
})

export const deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postMembersIdMemberBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardStarsSchema),
})

export const getMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardStarsSchema),
})

export const deleteMembersIdMemberBoardStarsIdBoardStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardStarsIdBoardSchema),
})

export const putMembersIdMemberBoardStarsIdBoardStarPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersBoardStarsPosSchema),
})

export const getMembersIdMemberBoardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      actions_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      actions_since: Schema.optionalKey(Schema.String),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      organization: Schema.optionalKey(Schema.String),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
      ),
      lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberBoardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberBoardsInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberBoardsInvitedFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      stickers: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      limit: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberCardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postMembersIdMemberCustomBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersCustomBoardBackgroundsSchema),
})

export const getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersCustomBoardBackgroundsSchema),
})

export const deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberCustomEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postMembersIdMemberCustomEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersCustomEmojiSchema),
})

export const getMembersIdMemberCustomEmojiIdCustomEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idCustomEmoji: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberCustomStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postMembersIdMemberCustomStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersCustomStickersSchema),
})

export const getMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idCustomSticker: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const deleteMembersIdMemberCustomStickersIdCustomStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idCustomSticker: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberDeltasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.String,
      ixLastUpdate: Schema.String,
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putMembersIdMemberFullNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersFullNameSchema),
})

export const putMembersIdMemberInitialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersInitialsSchema),
})

export const getMembersIdMemberNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      read_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      before: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberNotificationsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postMembersIdMemberOneTimeMessagesDismissedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersOneTimeMessagesDismissedSchema),
})

export const getMembersIdMemberOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      paid_account: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberOrganizationsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, filter: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getMembersIdMemberOrganizationsInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getMembersIdMemberOrganizationsInvitedFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putMembersIdMemberPrefsColorBlindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsColorBlindSchema),
})

export const putMembersIdMemberPrefsLocaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsLocaleSchema),
})

export const putMembersIdMemberPrefsMinutesBetweenSummariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsMinutesBetweenSummariesSchema),
})

export const getMembersIdMemberSavedSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postMembersIdMemberSavedSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSavedSearchesSchema),
})

export const getMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSavedSearchesSchema),
})

export const deleteMembersIdMemberSavedSearchesIdSavedSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSavedSearchesNameSchema),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchPosHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSavedSearchesPosSchema),
})

export const putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersSavedSearchesQuerySchema),
})

export const getMembersIdMemberTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putMembersIdMemberUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(MembersUsernameSchema),
})

export const getMembersIdMemberFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idMember: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display: Schema.optionalKey(Schema.String),
      entities: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      board: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      list: Schema.optionalKey(Schema.String),
      card: Schema.optionalKey(Schema.String),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      organization: Schema.optionalKey(Schema.String),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('displayName')),
      ),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putNotificationsIdNotificationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(NotificationsSchema),
})

export const getNotificationsIdNotificationBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationBoardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationCardFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationDisplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationEntitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationListFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationMemberFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationMemberCreatorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationMemberCreatorFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getNotificationsIdNotificationOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getNotificationsIdNotificationOrganizationFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putNotificationsIdNotificationUnreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idNotification: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(NotificationsUnreadSchema),
})

export const getNotificationsIdNotificationFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idNotification: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsSchema),
})

export const getOrganizationsIdOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_display: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      memberships_member: Schema.optionalKey(Schema.String),
      memberships_member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials, username and confirmed'),
        ),
      ),
      member_activity: Schema.optionalKey(Schema.String),
      membersInvited: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      membersInvited_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, initials, fullName and username'),
        ),
      ),
      boards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board_actions: Schema.optionalKey(Schema.String),
      board_actions_entities: Schema.optionalKey(Schema.String),
      board_actions_display: Schema.optionalKey(Schema.String),
      board_actions_format: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('list')),
      ),
      board_actions_since: Schema.optionalKey(Schema.String),
      board_actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      board_action_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      board_lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      paid_account: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          ),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putOrganizationsIdOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsSchema),
})

export const deleteOrganizationsIdOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getOrganizationsIdOrgActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.String),
      display: Schema.optionalKey(Schema.String),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      since: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      idModels: Schema.optionalKey(Schema.String),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      memberCreator: Schema.optionalKey(Schema.String),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getOrganizationsIdOrgBoardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      actions: Schema.optionalKey(Schema.String),
      actions_entities: Schema.optionalKey(Schema.String),
      actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
      actions_format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      actions_since: Schema.optionalKey(Schema.String),
      action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      organization: Schema.optionalKey(Schema.String),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
      ),
      lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getOrganizationsIdOrgBoardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, filter: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getOrganizationsIdOrgDeltasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.String,
      ixLastUpdate: Schema.String,
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putOrganizationsIdOrgDescHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsDescSchema),
})

export const putOrganizationsIdOrgDisplayNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsDisplayNameSchema),
})

export const postOrganizationsIdOrgLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsLogoSchema),
})

export const deleteOrganizationsIdOrgLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getOrganizationsIdOrgMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      activity: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putOrganizationsIdOrgMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsMembersSchema),
})

export const getOrganizationsIdOrgMembersFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, filter: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsMembersSchema),
})

export const deleteOrganizationsIdOrgMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const deleteOrganizationsIdOrgMembersIdMemberAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getOrganizationsIdOrgMembersIdMemberCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.optionalKey(Schema.String),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      members: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials and username'),
        ),
      ),
      checkItemStates: Schema.optionalKey(Schema.String),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      board: Schema.optionalKey(Schema.String),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
        ),
      ),
      list: Schema.optionalKey(Schema.String),
      list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putOrganizationsIdOrgMembersIdMemberDeactivatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMember: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsMembersDeactivatedSchema),
})

export const getOrganizationsIdOrgMembersInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getOrganizationsIdOrgMembersInvitedFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getOrganizationsIdOrgMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMembership: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      member: Schema.optionalKey(Schema.String),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
      ),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const putOrganizationsIdOrgMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrg: Schema.String, idMembership: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsMembershipsSchema),
})

export const putOrganizationsIdOrgNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsNameSchema),
})

export const putOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsAssociatedDomainSchema),
})

export const deleteOrganizationsIdOrgPrefsAssociatedDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema),
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema),
})

export const putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema),
})

export const putOrganizationsIdOrgPrefsExternalMembersDisabledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsExternalMembersDisabledSchema),
})

export const putOrganizationsIdOrgPrefsGoogleAppsVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsGoogleAppsVersionSchema),
})

export const putOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsOrgInviteRestrictSchema),
})

export const deleteOrganizationsIdOrgPrefsOrgInviteRestrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ value: Schema.String, key: Schema.String, token: Schema.String }),
  ),
})

export const putOrganizationsIdOrgPrefsPermissionLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(PrefsPermissionLevelSchema),
})

export const putOrganizationsIdOrgWebsiteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationsWebsiteSchema),
})

export const getOrganizationsIdOrgFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idOrg: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      idBoards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
      idOrganizations: Schema.String,
      idCards: Schema.optionalKey(Schema.String),
      modelTypes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and idOrganization')),
      ),
      boards_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      cards_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
      cards_page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      card_board: Schema.optionalKey(Schema.String),
      card_list: Schema.optionalKey(Schema.String),
      card_members: Schema.optionalKey(Schema.String),
      card_stickers: Schema.optionalKey(Schema.String),
      card_attachments: Schema.optionalKey(Schema.String),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
      ),
      organizations_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash, fullName, initials, username and confirmed'),
        ),
      ),
      members_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
      partial: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getSearchMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('8'))),
      idBoard: Schema.optionalKey(Schema.String),
      idOrganization: Schema.optionalKey(Schema.String),
      onlyOrgMembers: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const postSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(SessionsSchema),
})

export const getSessionsSocketHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putSessionsIdSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(SessionsSchema),
})

export const putSessionsIdSessionStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idSession: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(SessionsStatusSchema),
})

export const getTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      webhooks: Schema.optionalKey(Schema.String),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const deleteTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getTokensTokenMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      key: Schema.String,
      token: Schema.String,
    }),
  ),
})

export const getTokensTokenMemberFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putTokensTokenWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(TokensWebhooksSchema),
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(TokensWebhooksSchema),
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, idWebhook: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, idWebhook: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getTokensTokenFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, field: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const getTypesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const postWebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksSchema),
})

export const putWebhooksIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksSchema),
})

export const getWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksSchema),
})

export const deleteWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})

export const putWebhooksIdWebhookActiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksActiveSchema),
})

export const putWebhooksIdWebhookCallbackURLHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksCallbackURLSchema),
})

export const putWebhooksIdWebhookDescriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksDescriptionSchema),
})

export const putWebhooksIdWebhookIdModelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idWebhook: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhooksIdModelSchema),
})

export const getWebhooksIdWebhookFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idWebhook: Schema.String, field: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
})
