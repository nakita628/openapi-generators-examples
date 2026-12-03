import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const ActionsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'actions' })

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const ActionsCommentsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'actions_comments' })

export type ActionsComments = Schema.Schema.Type<typeof ActionsCommentsSchema>

export const ActionsTextSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'actions_text' })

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
}).annotate({ identifier: 'boards' })

export type Boards = Schema.Schema.Type<typeof BoardsSchema>

export const BoardsChecklistsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'boards_checklists' })

export type BoardsChecklists = Schema.Schema.Type<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'boards_closed' })

export type BoardsClosed = Schema.Schema.Type<typeof BoardsClosedSchema>

export const BoardsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'boards_desc' })

export type BoardsDesc = Schema.Schema.Type<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'boards_idOrganization' })

export type BoardsIdOrganization = Schema.Schema.Type<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'boards_labels' })

export type BoardsLabels = Schema.Schema.Type<typeof BoardsLabelsSchema>

export const BoardsListsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'boards_lists' })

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
}).annotate({ identifier: 'boards_members' })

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
}).annotate({ identifier: 'boards_memberships' })

export type BoardsMemberships = Schema.Schema.Type<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'boards_name' })

export type BoardsName = Schema.Schema.Type<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: calendar, cardAging, recap or voting' }),
  ),
}).annotate({ identifier: 'boards_powerUps' })

export type BoardsPowerUps = Schema.Schema.Type<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'boards_subscribed' })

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
}).annotate({ identifier: 'cards' })

export type Cards = Schema.Schema.Type<typeof CardsSchema>

export const CardsActionsCommentsSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'cards_actions_comments' })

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
}).annotate({ identifier: 'cards_attachments' })

export type CardsAttachments = Schema.Schema.Type<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'cards_checklist_checkItem' })

export type CardsChecklistCheckItem = Schema.Schema.Type<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'cards_checklist_checkItem_name' })

export type CardsChecklistCheckItemName = Schema.Schema.Type<
  typeof CardsChecklistCheckItemNameSchema
>

export const CardsChecklistCheckItemPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'cards_checklist_checkItem_pos' })

export type CardsChecklistCheckItemPos = Schema.Schema.Type<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: complete, false, incomplete or true' }),
  ),
}).annotate({ identifier: 'cards_checklist_checkItem_state' })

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
}).annotate({ identifier: 'cards_checklist_idChecklistCurrent_checkItem' })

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
}).annotate({ identifier: 'cards_checklists' })

export type CardsChecklists = Schema.Schema.Type<typeof CardsChecklistsSchema>

export const CardsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'cards_closed' })

export type CardsClosed = Schema.Schema.Type<typeof CardsClosedSchema>

export const CardsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'cards_desc' })

export type CardsDesc = Schema.Schema.Type<typeof CardsDescSchema>

export const CardsDueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A date, or null' })),
}).annotate({ identifier: 'cards_due' })

export type CardsDue = Schema.Schema.Type<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the image attachment of this card to use as its cover, or null for no cover',
    }),
  ),
}).annotate({ identifier: 'cards_idAttachmentCover' })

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
}).annotate({ identifier: 'cards_idBoard' })

export type CardsIdBoard = Schema.Schema.Type<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the label to add' })),
}).annotate({ identifier: 'cards_idLabels' })

export type CardsIdLabels = Schema.Schema.Type<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the list the card should be moved to' }),
  ),
}).annotate({ identifier: 'cards_idList' })

export type CardsIdList = Schema.Schema.Type<typeof CardsIdListSchema>

export const CardsIdMembersSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the member to add to the card' }),
  ),
}).annotate({ identifier: 'cards_idMembers' })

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
}).annotate({ identifier: 'cards_labels' })

export type CardsLabels = Schema.Schema.Type<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the member to vote &#39;yes&#39; on the card',
    }),
  ),
}).annotate({ identifier: 'cards_membersVoted' })

export type CardsMembersVoted = Schema.Schema.Type<typeof CardsMembersVotedSchema>

export const CardsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'cards_name' })

export type CardsName = Schema.Schema.Type<typeof CardsNameSchema>

export const CardsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'cards_pos' })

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
}).annotate({ identifier: 'cards_stickers' })

export type CardsStickers = Schema.Schema.Type<typeof CardsStickersSchema>

export const CardsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'cards_subscribed' })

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
}).annotate({ identifier: 'checklists' })

export type Checklists = Schema.Schema.Type<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = Schema.Struct({
  checked: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'checklists_checkItems' })

export type ChecklistsCheckItems = Schema.Schema.Type<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the card that the checklist is on' }),
  ),
}).annotate({ identifier: 'checklists_idCard' })

export type ChecklistsIdCard = Schema.Schema.Type<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'checklists_name' })

export type ChecklistsName = Schema.Schema.Type<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'checklists_pos' })

export type ChecklistsPos = Schema.Schema.Type<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_blue' })

export type LabelNamesBlue = Schema.Schema.Type<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_green' })

export type LabelNamesGreen = Schema.Schema.Type<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_orange' })

export type LabelNamesOrange = Schema.Schema.Type<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_purple' })

export type LabelNamesPurple = Schema.Schema.Type<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_red' })

export type LabelNamesRed = Schema.Schema.Type<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labelNames_yellow' })

export type LabelNamesYellow = Schema.Schema.Type<typeof LabelNamesYellowSchema>

export const LabelsSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
  idBoard: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labels' })

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const LabelsColorSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'A valid label color or null' })),
}).annotate({ identifier: 'labels_color' })

export type LabelsColor = Schema.Schema.Type<typeof LabelsColorSchema>

export const LabelsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'labels_name' })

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
}).annotate({ identifier: 'lists' })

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
}).annotate({ identifier: 'lists_cards' })

export type ListsCards = Schema.Schema.Type<typeof ListsCardsSchema>

export const ListsClosedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'lists_closed' })

export type ListsClosed = Schema.Schema.Type<typeof ListsClosedSchema>

export const ListsIdBoardSchema = Schema.Struct({
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'position of the list on the new board' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board the list should be moved to' }),
  ),
}).annotate({ identifier: 'lists_idBoard' })

export type ListsIdBoard = Schema.Schema.Type<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the board that the cards should be moved to' }),
  ),
}).annotate({ identifier: 'lists_moveAllCards' })

export type ListsMoveAllCards = Schema.Schema.Type<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'lists_name' })

export type ListsName = Schema.Schema.Type<typeof ListsNameSchema>

export const ListsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'lists_pos' })

export type ListsPos = Schema.Schema.Type<typeof ListsPosSchema>

export const ListsSubscribedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'lists_subscribed' })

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
}).annotate({ identifier: 'members' })

export type Members = Schema.Schema.Type<typeof MembersSchema>

export const MembersAvatarSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
}).annotate({ identifier: 'members_avatar' })

export type MembersAvatar = Schema.Schema.Type<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: gravatar, none or upload' }),
  ),
}).annotate({ identifier: 'members_avatarSource' })

export type MembersAvatarSource = Schema.Schema.Type<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'members_bio' })

export type MembersBio = Schema.Schema.Type<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'members_boardBackgrounds' })

export type MembersBoardBackgrounds = Schema.Schema.Type<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = Schema.Struct({
  idBoard: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the board to star' }),
  ),
  pos: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'members_boardStars' })

export type MembersBoardStars = Schema.Schema.Type<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
}).annotate({ identifier: 'members_boardStars_idBoard' })

export type MembersBoardStarsIdBoard = Schema.Schema.Type<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'members_boardStars_pos' })

export type MembersBoardStarsPos = Schema.Schema.Type<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = Schema.Struct({
  brightness: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: dark, light or unknown' }),
  ),
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  tile: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'members_customBoardBackgrounds' })

export type MembersCustomBoardBackgrounds = Schema.Schema.Type<
  typeof MembersCustomBoardBackgroundsSchema
>

export const MembersCustomEmojiSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 2 to 64' }),
  ),
}).annotate({ identifier: 'members_customEmoji' })

export type MembersCustomEmoji = Schema.Schema.Type<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
}).annotate({ identifier: 'members_customStickers' })

export type MembersCustomStickers = Schema.Schema.Type<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
}).annotate({ identifier: 'members_fullName' })

export type MembersFullName = Schema.Schema.Type<typeof MembersFullNameSchema>

export const MembersInitialsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
    }),
  ),
}).annotate({ identifier: 'members_initials' })

export type MembersInitials = Schema.Schema.Type<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Type of message dismissed' })),
}).annotate({ identifier: 'members_oneTimeMessagesDismissed' })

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
}).annotate({ identifier: 'members_savedSearches' })

export type MembersSavedSearches = Schema.Schema.Type<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A non-empty string with at least one non-space character',
    }),
  ),
}).annotate({ identifier: 'members_savedSearches_name' })

export type MembersSavedSearchesName = Schema.Schema.Type<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A position. top , bottom , or a positive number.' }),
  ),
}).annotate({ identifier: 'members_savedSearches_pos' })

export type MembersSavedSearchesPos = Schema.Schema.Type<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 1 to 16384' }),
  ),
}).annotate({ identifier: 'members_savedSearches_query' })

export type MembersSavedSearchesQuery = Schema.Schema.Type<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
}).annotate({ identifier: 'members_username' })

export type MembersUsername = Schema.Schema.Type<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: bottom or top' })),
}).annotate({ identifier: 'myPrefs_emailPosition' })

export type MyPrefsEmailPosition = Schema.Schema.Type<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'An id' })),
}).annotate({ identifier: 'myPrefs_idEmailList' })

export type MyPrefsIdEmailList = Schema.Schema.Type<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'myPrefs_showListGuide' })

export type MyPrefsShowListGuide = Schema.Schema.Type<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'myPrefs_showSidebar' })

export type MyPrefsShowSidebar = Schema.Schema.Type<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'myPrefs_showSidebarActivity' })

export type MyPrefsShowSidebarActivity = Schema.Schema.Type<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'myPrefs_showSidebarBoardActions' })

export type MyPrefsShowSidebarBoardActions = Schema.Schema.Type<
  typeof MyPrefsShowSidebarBoardActionsSchema
>

export const MyPrefsShowSidebarMembersSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'myPrefs_showSidebarMembers' })

export type MyPrefsShowSidebarMembers = Schema.Schema.Type<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = Schema.Struct({
  unread: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'notifications' })

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const NotificationsUnreadSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'notifications_unread' })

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
}).annotate({ identifier: 'organizations' })

export type Organizations = Schema.Schema.Type<typeof OrganizationsSchema>

export const OrganizationsDescSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'organizations_desc' })

export type OrganizationsDesc = Schema.Schema.Type<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
    }),
  ),
}).annotate({ identifier: 'organizations_displayName' })

export type OrganizationsDisplayName = Schema.Schema.Type<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String.annotate({ description: 'A file' })),
}).annotate({ identifier: 'organizations_logo' })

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
}).annotate({ identifier: 'organizations_members' })

export type OrganizationsMembers = Schema.Schema.Type<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'organizations_members_deactivated' })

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
}).annotate({ identifier: 'organizations_memberships' })

export type OrganizationsMemberships = Schema.Schema.Type<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
    }),
  ),
}).annotate({ identifier: 'organizations_name' })

export type OrganizationsName = Schema.Schema.Type<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL starting with http:// or https:// or null' }),
  ),
}).annotate({ identifier: 'organizations_website' })

export type OrganizationsWebsite = Schema.Schema.Type<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The google apps domain to link this org to.' }),
  ),
}).annotate({ identifier: 'prefs_associatedDomain' })

export type PrefsAssociatedDomain = Schema.Schema.Type<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A standard background name, or the id of a custom background',
    }),
  ),
}).annotate({ identifier: 'prefs_background' })

export type PrefsBackground = Schema.Schema.Type<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: admin, none or org' })),
}).annotate({ identifier: 'prefs_boardVisibilityRestrict' })

export type PrefsBoardVisibilityRestrict = Schema.Schema.Type<
  typeof PrefsBoardVisibilityRestrictSchema
>

export const PrefsCalendarFeedEnabledSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'prefs_calendarFeedEnabled' })

export type PrefsCalendarFeedEnabled = Schema.Schema.Type<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: pirate or regular' })),
}).annotate({ identifier: 'prefs_cardAging' })

export type PrefsCardAging = Schema.Schema.Type<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'prefs_cardCovers' })

export type PrefsCardCovers = Schema.Schema.Type<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'prefs_colorBlind' })

export type PrefsColorBlind = Schema.Schema.Type<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
}).annotate({ identifier: 'prefs_comments' })

export type PrefsComments = Schema.Schema.Type<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'prefs_externalMembersDisabled' })

export type PrefsExternalMembersDisabled = Schema.Schema.Type<
  typeof PrefsExternalMembersDisabledSchema
>

export const PrefsGoogleAppsVersionSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'a number from 1 to 2' })),
}).annotate({ identifier: 'prefs_googleAppsVersion' })

export type PrefsGoogleAppsVersion = Schema.Schema.Type<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: admins or members' })),
}).annotate({ identifier: 'prefs_invitations' })

export type PrefsInvitations = Schema.Schema.Type<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 255' }),
  ),
}).annotate({ identifier: 'prefs_locale' })

export type PrefsLocale = Schema.Schema.Type<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: '-1 (disabled), 1 or 60' })),
}).annotate({ identifier: 'prefs_minutesBetweenSummaries' })

export type PrefsMinutesBetweenSummaries = Schema.Schema.Type<
  typeof PrefsMinutesBetweenSummariesSchema
>

export const PrefsOrgInviteRestrictSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'An email address with optional expansion tokens' }),
  ),
}).annotate({ identifier: 'prefs_orgInviteRestrict' })

export type PrefsOrgInviteRestrict = Schema.Schema.Type<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'One of: private or public' })),
}).annotate({ identifier: 'prefs_permissionLevel' })

export type PrefsPermissionLevel = Schema.Schema.Type<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'prefs_selfJoin' })

export type PrefsSelfJoin = Schema.Schema.Type<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: disabled, members, observers, org or public' }),
  ),
}).annotate({ identifier: 'prefs_voting' })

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
}).annotate({ identifier: 'sessions' })

export type Sessions = Schema.Schema.Type<typeof SessionsSchema>

export const SessionsStatusSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of: active, disconnected or idle' }),
  ),
}).annotate({ identifier: 'sessions_status' })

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
}).annotate({ identifier: 'tokens_webhooks' })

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
}).annotate({ identifier: 'webhooks' })

export type Webhooks = Schema.Schema.Type<typeof WebhooksSchema>

export const WebhooksActiveSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: ' true or false' })),
}).annotate({ identifier: 'webhooks_active' })

export type WebhooksActive = Schema.Schema.Type<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A valid URL that is reachable with a HEAD request' }),
  ),
}).annotate({ identifier: 'webhooks_callbackURL' })

export type WebhooksCallbackURL = Schema.Schema.Type<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'a string with a length from 0 to 16384' }),
  ),
}).annotate({ identifier: 'webhooks_description' })

export type WebhooksDescription = Schema.Schema.Type<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the model to be monitored' }),
  ),
}).annotate({ identifier: 'webhooks_idModel' })

export type WebhooksIdModel = Schema.Schema.Type<typeof WebhooksIdModelSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
export const ApiTokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const BoardsMembersRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(BoardsMembersSchema)) },
  },
  description: 'Attributes of "Boards Members" to be updated.',
  required: true,
}
export const OrganizationsMembersRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationsMembersSchema)) },
  },
  description: 'Attributes of "Organizations Members" to be updated.',
  required: true,
}
export const PrefsBoardVisibilityRestrictRequestBody = {
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
    },
  },
  description: 'Attributes of "Prefs Board Visibility Restrict" to be updated.',
  required: true,
}
export const PrefsPermissionLevelRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PrefsPermissionLevelSchema)) },
  },
  description: 'Attributes of "Prefs Permission Level" to be updated.',
  required: true,
}
export const WebhooksRequestBody = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhooksSchema)) } },
  description: 'Attributes of "Webhooks" to be updated.',
  required: true,
}
