import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActionsSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'actions' },
)

export type Actions = Static<typeof ActionsSchema>

export const ActionsCommentsSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'actions_comments' },
)

export type ActionsComments = Static<typeof ActionsCommentsSchema>

export const ActionsTextSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'actions_text' },
)

export type ActionsText = Static<typeof ActionsTextSchema>

export const BoardsSchema = Type.Object(
  {
    closed: Type.Optional(Type.String({ description: ' true or false' })),
    desc: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    idBoardSource: Type.Optional(
      Type.String({ description: 'The id of the board to copy into the new board' }),
    ),
    idOrganization: Type.Optional(
      Type.String({ description: 'The id or name of the organization to add the board to.' }),
    ),
    keepFromSource: Type.Optional(
      Type.String({ description: 'Components of the source board to copy.' }),
    ),
    'labelNames/blue': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    'labelNames/green': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    'labelNames/orange': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    'labelNames/purple': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    'labelNames/red': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    'labelNames/yellow': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    powerUps: Type.Optional(
      Type.String({
        description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
      }),
    ),
    'prefs/background': Type.Optional(
      Type.String({ description: 'A standard background name, or the id of a custom background' }),
    ),
    'prefs/calendarFeedEnabled': Type.Optional(Type.String({ description: ' true or false' })),
    'prefs/cardAging': Type.Optional(Type.String({ description: 'One of: pirate or regular' })),
    'prefs/cardCovers': Type.Optional(Type.String({ description: ' true or false' })),
    'prefs/comments': Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
    'prefs/invitations': Type.Optional(Type.String({ description: 'One of: admins or members' })),
    'prefs/permissionLevel': Type.Optional(
      Type.String({ description: 'One of: org, private or public' }),
    ),
    'prefs/selfJoin': Type.Optional(Type.String({ description: ' true or false' })),
    'prefs/voting': Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
    prefs_background: Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    prefs_cardAging: Type.Optional(Type.String({ description: 'One of: pirate or regular' })),
    prefs_cardCovers: Type.Optional(Type.String({ description: ' true or false' })),
    prefs_comments: Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
    prefs_invitations: Type.Optional(Type.String({ description: 'One of: admins or members' })),
    prefs_permissionLevel: Type.Optional(
      Type.String({ description: 'One of: org, private or public' }),
    ),
    prefs_selfJoin: Type.Optional(Type.String({ description: ' true or false' })),
    prefs_voting: Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
    subscribed: Type.Optional(Type.String({ description: ' true or false' })),
  },
  { ref: 'boards' },
)

export type Boards = Static<typeof BoardsSchema>

export const BoardsChecklistsSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'boards_checklists' },
)

export type BoardsChecklists = Static<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'boards_closed' },
)

export type BoardsClosed = Static<typeof BoardsClosedSchema>

export const BoardsDescSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'boards_desc' },
)

export type BoardsDesc = Static<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'boards_idOrganization' },
)

export type BoardsIdOrganization = Static<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'A valid label color or null' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
  },
  { ref: 'boards_labels' },
)

export type BoardsLabels = Static<typeof BoardsLabelsSchema>

export const BoardsListsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'boards_lists' },
)

export type BoardsLists = Static<typeof BoardsListsSchema>

export const BoardsMembersSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'An email address' })),
    fullName: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'One of: admin, normal or observer' })),
  },
  { ref: 'boards_members' },
)

export type BoardsMembers = Static<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = Type.Object(
  {
    member_fields: Type.Optional(
      Type.String({
        description:
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'One of: admin, normal or observer' })),
  },
  { ref: 'boards_memberships' },
)

export type BoardsMemberships = Static<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'boards_name' },
)

export type BoardsName = Static<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'One of: calendar, cardAging, recap or voting' }),
    ),
  },
  { ref: 'boards_powerUps' },
)

export type BoardsPowerUps = Static<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'boards_subscribed' },
)

export type BoardsSubscribed = Static<typeof BoardsSubscribedSchema>

export const CardsSchema = Type.Object(
  {
    closed: Type.Optional(Type.String({ description: ' true or false' })),
    desc: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    due: Type.Optional(Type.String({ description: 'A date, or null' })),
    fileSource: Type.Optional(Type.String({ description: 'A file' })),
    idAttachmentCover: Type.Optional(
      Type.String({
        description:
          'Id of the image attachment of this card to use as its cover, or null for no cover',
      }),
    ),
    idBoard: Type.Optional(
      Type.String({ description: 'id of the board the card should be moved to' }),
    ),
    idCardSource: Type.Optional(
      Type.String({ description: 'The id of the card to copy into a new card.' }),
    ),
    idLabels: Type.Optional(
      Type.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
    ),
    idList: Type.Optional(
      Type.String({ description: 'id of the list that the card should be added to' }),
    ),
    idMembers: Type.Optional(
      Type.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
    ),
    keepFromSource: Type.Optional(
      Type.String({ description: 'Properties of the card to copy over from the source.' }),
    ),
    labels: Type.Optional(
      Type.String({
        description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
      }),
    ),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
    subscribed: Type.Optional(Type.String({ description: ' true or false' })),
    urlSource: Type.Optional(
      Type.String({ description: 'A URL starting with http:// or https:// or null' }),
    ),
  },
  { ref: 'cards' },
)

export type Cards = Static<typeof CardsSchema>

export const CardsActionsCommentsSchema = Type.Object(
  { text: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'cards_actions_comments' },
)

export type CardsActionsComments = Static<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = Type.Object(
  {
    file: Type.Optional(Type.String({ description: 'A file' })),
    mimeType: Type.Optional(Type.String({ description: 'a string with a length from 0 to 256' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 256' })),
    url: Type.Optional(
      Type.String({ description: 'A URL starting with http:// or https:// or null' }),
    ),
  },
  { ref: 'cards_attachments' },
)

export type CardsAttachments = Static<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'cards_checklist_checkItem' },
)

export type CardsChecklistCheckItem = Static<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'cards_checklist_checkItem_name' },
)

export type CardsChecklistCheckItemName = Static<typeof CardsChecklistCheckItemNameSchema>

export const CardsChecklistCheckItemPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'cards_checklist_checkItem_pos' },
)

export type CardsChecklistCheckItemPos = Static<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'One of: complete, false, incomplete or true' }),
    ),
  },
  { ref: 'cards_checklist_checkItem_state' },
)

export type CardsChecklistCheckItemState = Static<typeof CardsChecklistCheckItemStateSchema>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = Type.Object(
  {
    idChecklist: Type.Optional(Type.String({ description: 'An id, or null' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
    state: Type.Optional(
      Type.String({ description: 'One of: complete, false, incomplete or true' }),
    ),
  },
  { ref: 'cards_checklist_idChecklistCurrent_checkItem' },
)

export type CardsChecklistIdChecklistCurrentCheckItem = Static<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = Type.Object(
  {
    idChecklistSource: Type.Optional(
      Type.String({ description: 'The id of the source checklist to copy into a new checklist.' }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    value: Type.Optional(
      Type.String({
        description: 'The id of the checklist to add to the card, or null to create a new one.',
      }),
    ),
  },
  { ref: 'cards_checklists' },
)

export type CardsChecklists = Static<typeof CardsChecklistsSchema>

export const CardsClosedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'cards_closed' },
)

export type CardsClosed = Static<typeof CardsClosedSchema>

export const CardsDescSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'cards_desc' },
)

export type CardsDesc = Static<typeof CardsDescSchema>

export const CardsDueSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'A date, or null' })) },
  { ref: 'cards_due' },
)

export type CardsDue = Static<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'Id of the image attachment of this card to use as its cover, or null for no cover',
      }),
    ),
  },
  { ref: 'cards_idAttachmentCover' },
)

export type CardsIdAttachmentCover = Static<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = Type.Object(
  {
    idList: Type.Optional(
      Type.String({
        description: 'id of the list that the card should be moved to on the new board',
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'id of the board the card should be moved to' }),
    ),
  },
  { ref: 'cards_idBoard' },
)

export type CardsIdBoard = Static<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'The id of the label to add' })) },
  { ref: 'cards_idLabels' },
)

export type CardsIdLabels = Static<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'id of the list the card should be moved to' }),
    ),
  },
  { ref: 'cards_idList' },
)

export type CardsIdList = Static<typeof CardsIdListSchema>

export const CardsIdMembersSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'The id of the member to add to the card' })) },
  { ref: 'cards_idMembers' },
)

export type CardsIdMembers = Static<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'A valid label color or null' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    value: Type.Optional(
      Type.String({
        description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      }),
    ),
  },
  { ref: 'cards_labels' },
)

export type CardsLabels = Static<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'The id of the member to vote &#39;yes&#39; on the card' }),
    ),
  },
  { ref: 'cards_membersVoted' },
)

export type CardsMembersVoted = Static<typeof CardsMembersVotedSchema>

export const CardsNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'cards_name' },
)

export type CardsName = Static<typeof CardsNameSchema>

export const CardsPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'cards_pos' },
)

export type CardsPos = Static<typeof CardsPosSchema>

export const CardsStickersSchema = Type.Object(
  {
    image: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    left: Type.Optional(Type.String({ description: 'undefined' })),
    rotate: Type.Optional(Type.String({ description: 'undefined' })),
    top: Type.Optional(Type.String({ description: 'undefined' })),
    zIndex: Type.Optional(
      Type.String({ description: 'Valid Z values for stickers, must be an integer' }),
    ),
  },
  { ref: 'cards_stickers' },
)

export type CardsStickers = Static<typeof CardsStickersSchema>

export const CardsSubscribedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'cards_subscribed' },
)

export type CardsSubscribed = Static<typeof CardsSubscribedSchema>

export const ChecklistsSchema = Type.Object(
  {
    idBoard: Type.Optional(
      Type.String({ description: 'id of the board that the checklist should be added to' }),
    ),
    idCard: Type.Optional(
      Type.String({ description: 'id of the card that the checklist should be added to' }),
    ),
    idChecklistSource: Type.Optional(
      Type.String({ description: 'The id of the source checklist to copy into a new checklist.' }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'checklists' },
)

export type Checklists = Static<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = Type.Object(
  {
    checked: Type.Optional(Type.String({ description: ' true or false' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'checklists_checkItems' },
)

export type ChecklistsCheckItems = Static<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'The id of the card that the checklist is on' }),
    ),
  },
  { ref: 'checklists_idCard' },
)

export type ChecklistsIdCard = Static<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'checklists_name' },
)

export type ChecklistsName = Static<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'checklists_pos' },
)

export type ChecklistsPos = Static<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_blue' },
)

export type LabelNamesBlue = Static<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_green' },
)

export type LabelNamesGreen = Static<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_orange' },
)

export type LabelNamesOrange = Static<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_purple' },
)

export type LabelNamesPurple = Static<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_red' },
)

export type LabelNamesRed = Static<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labelNames_yellow' },
)

export type LabelNamesYellow = Static<typeof LabelNamesYellowSchema>

export const LabelsSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'A valid label color or null' })),
    idBoard: Type.Optional(Type.String({ description: 'An id' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
  },
  { ref: 'labels' },
)

export type Labels = Static<typeof LabelsSchema>

export const LabelsColorSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'A valid label color or null' })) },
  { ref: 'labels_color' },
)

export type LabelsColor = Static<typeof LabelsColorSchema>

export const LabelsNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'labels_name' },
)

export type LabelsName = Static<typeof LabelsNameSchema>

export const ListsSchema = Type.Object(
  {
    closed: Type.Optional(Type.String({ description: ' true or false' })),
    idBoard: Type.Optional(
      Type.String({ description: 'id of the board that the list should be added to' }),
    ),
    idListSource: Type.Optional(
      Type.String({ description: 'The id of the list to copy into a new list.' }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
    subscribed: Type.Optional(Type.String({ description: ' true or false' })),
  },
  { ref: 'lists' },
)

export type Lists = Static<typeof ListsSchema>

export const ListsCardsSchema = Type.Object(
  {
    desc: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    due: Type.Optional(Type.String({ description: 'A date, or null' })),
    idMembers: Type.Optional(
      Type.String({ description: 'A comma-separated list of objectIds, 24-character hex strings' }),
    ),
    labels: Type.Optional(
      Type.String({
        description: 'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
  },
  { ref: 'lists_cards' },
)

export type ListsCards = Static<typeof ListsCardsSchema>

export const ListsClosedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'lists_closed' },
)

export type ListsClosed = Static<typeof ListsClosedSchema>

export const ListsIdBoardSchema = Type.Object(
  {
    pos: Type.Optional(Type.String({ description: 'position of the list on the new board' })),
    value: Type.Optional(
      Type.String({ description: 'id of the board the list should be moved to' }),
    ),
  },
  { ref: 'lists_idBoard' },
)

export type ListsIdBoard = Static<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = Type.Object(
  {
    idBoard: Type.Optional(
      Type.String({ description: 'id of the board that the cards should be moved to' }),
    ),
  },
  { ref: 'lists_moveAllCards' },
)

export type ListsMoveAllCards = Static<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'lists_name' },
)

export type ListsName = Static<typeof ListsNameSchema>

export const ListsPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'lists_pos' },
)

export type ListsPos = Static<typeof ListsPosSchema>

export const ListsSubscribedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'lists_subscribed' },
)

export type ListsSubscribed = Static<typeof ListsSubscribedSchema>

export const MembersSchema = Type.Object(
  {
    avatarSource: Type.Optional(Type.String({ description: 'One of: gravatar, none or upload' })),
    bio: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    fullName: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
    initials: Type.Optional(
      Type.String({
        description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
      }),
    ),
    'prefs/colorBlind': Type.Optional(Type.String({ description: ' true or false' })),
    'prefs/locale': Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 255' }),
    ),
    'prefs/minutesBetweenSummaries': Type.Optional(
      Type.String({ description: '-1 (disabled), 1 or 60' }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      }),
    ),
  },
  { ref: 'members' },
)

export type Members = Static<typeof MembersSchema>

export const MembersAvatarSchema = Type.Object(
  { file: Type.Optional(Type.String({ description: 'A file' })) },
  { ref: 'members_avatar' },
)

export type MembersAvatar = Static<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: gravatar, none or upload' })) },
  { ref: 'members_avatarSource' },
)

export type MembersAvatarSource = Static<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'members_bio' },
)

export type MembersBio = Static<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = Type.Object(
  {
    brightness: Type.Optional(Type.String({ description: 'One of: dark, light or unknown' })),
    file: Type.Optional(Type.String({ description: 'A file' })),
    tile: Type.Optional(Type.String({ description: ' true or false' })),
  },
  { ref: 'members_boardBackgrounds' },
)

export type MembersBoardBackgrounds = Static<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = Type.Object(
  {
    idBoard: Type.Optional(Type.String({ description: 'The id of the board to star' })),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'members_boardStars' },
)

export type MembersBoardStars = Static<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'An id' })) },
  { ref: 'members_boardStars_idBoard' },
)

export type MembersBoardStarsIdBoard = Static<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'members_boardStars_pos' },
)

export type MembersBoardStarsPos = Static<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = Type.Object(
  {
    brightness: Type.Optional(Type.String({ description: 'One of: dark, light or unknown' })),
    file: Type.Optional(Type.String({ description: 'A file' })),
    tile: Type.Optional(Type.String({ description: ' true or false' })),
  },
  { ref: 'members_customBoardBackgrounds' },
)

export type MembersCustomBoardBackgrounds = Static<typeof MembersCustomBoardBackgroundsSchema>

export const MembersCustomEmojiSchema = Type.Object(
  {
    file: Type.Optional(Type.String({ description: 'A file' })),
    name: Type.Optional(Type.String({ description: 'a string with a length from 2 to 64' })),
  },
  { ref: 'members_customEmoji' },
)

export type MembersCustomEmoji = Static<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = Type.Object(
  { file: Type.Optional(Type.String({ description: 'A file' })) },
  { ref: 'members_customStickers' },
)

export type MembersCustomStickers = Static<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
  },
  { ref: 'members_fullName' },
)

export type MembersFullName = Static<typeof MembersFullNameSchema>

export const MembersInitialsSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
      }),
    ),
  },
  { ref: 'members_initials' },
)

export type MembersInitials = Static<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'Type of message dismissed' })) },
  { ref: 'members_oneTimeMessagesDismissed' },
)

export type MembersOneTimeMessagesDismissed = Static<typeof MembersOneTimeMessagesDismissedSchema>

export const MembersSavedSearchesSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'A non-empty string with at least one non-space character' }),
    ),
    pos: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
    query: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })),
  },
  { ref: 'members_savedSearches' },
)

export type MembersSavedSearches = Static<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A non-empty string with at least one non-space character' }),
    ),
  },
  { ref: 'members_savedSearches_name' },
)

export type MembersSavedSearchesName = Static<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A position. top , bottom , or a positive number.' }),
    ),
  },
  { ref: 'members_savedSearches_pos' },
)

export type MembersSavedSearchesPos = Static<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 1 to 16384' })) },
  { ref: 'members_savedSearches_query' },
)

export type MembersSavedSearchesQuery = Static<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      }),
    ),
  },
  { ref: 'members_username' },
)

export type MembersUsername = Static<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: bottom or top' })) },
  { ref: 'myPrefs_emailPosition' },
)

export type MyPrefsEmailPosition = Static<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'An id' })) },
  { ref: 'myPrefs_idEmailList' },
)

export type MyPrefsIdEmailList = Static<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'myPrefs_showListGuide' },
)

export type MyPrefsShowListGuide = Static<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'myPrefs_showSidebar' },
)

export type MyPrefsShowSidebar = Static<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'myPrefs_showSidebarActivity' },
)

export type MyPrefsShowSidebarActivity = Static<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'myPrefs_showSidebarBoardActions' },
)

export type MyPrefsShowSidebarBoardActions = Static<typeof MyPrefsShowSidebarBoardActionsSchema>

export const MyPrefsShowSidebarMembersSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'myPrefs_showSidebarMembers' },
)

export type MyPrefsShowSidebarMembers = Static<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = Type.Object(
  { unread: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'notifications' },
)

export type Notifications = Static<typeof NotificationsSchema>

export const NotificationsUnreadSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'notifications_unread' },
)

export type NotificationsUnread = Static<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = Type.Object(
  {
    desc: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    displayName: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })),
    'prefs/associatedDomain': Type.Optional(
      Type.String({ description: 'The google apps domain to link this org to.' }),
    ),
    'prefs/boardVisibilityRestrict/org': Type.Optional(
      Type.String({ description: 'One of: admin, none or org' }),
    ),
    'prefs/boardVisibilityRestrict/private': Type.Optional(
      Type.String({ description: 'One of: admin, none or org' }),
    ),
    'prefs/boardVisibilityRestrict/public': Type.Optional(
      Type.String({ description: 'One of: admin, none or org' }),
    ),
    'prefs/externalMembersDisabled': Type.Optional(Type.String({ description: ' true or false' })),
    'prefs/googleAppsVersion': Type.Optional(Type.String({ description: 'a number from 1 to 2' })),
    'prefs/orgInviteRestrict': Type.Optional(
      Type.String({ description: 'An email address with optional expansion tokens' }),
    ),
    'prefs/permissionLevel': Type.Optional(
      Type.String({ description: 'One of: private or public' }),
    ),
    website: Type.Optional(
      Type.String({ description: 'A URL starting with http:// or https:// or null' }),
    ),
  },
  { ref: 'organizations' },
)

export type Organizations = Static<typeof OrganizationsSchema>

export const OrganizationsDescSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'organizations_desc' },
)

export type OrganizationsDesc = Static<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
  },
  { ref: 'organizations_displayName' },
)

export type OrganizationsDisplayName = Static<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = Type.Object(
  { file: Type.Optional(Type.String({ description: 'A file' })) },
  { ref: 'organizations_logo' },
)

export type OrganizationsLogo = Static<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'An email address' })),
    fullName: Type.Optional(
      Type.String({
        description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'One of: admin, normal or observer' })),
  },
  { ref: 'organizations_members' },
)

export type OrganizationsMembers = Static<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'organizations_members_deactivated' },
)

export type OrganizationsMembersDeactivated = Static<typeof OrganizationsMembersDeactivatedSchema>

export const OrganizationsMembershipsSchema = Type.Object(
  {
    member_fields: Type.Optional(
      Type.String({
        description:
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'One of: admin, normal or observer' })),
  },
  { ref: 'organizations_memberships' },
)

export type OrganizationsMemberships = Static<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
      }),
    ),
  },
  { ref: 'organizations_name' },
)

export type OrganizationsName = Static<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A URL starting with http:// or https:// or null' }),
    ),
  },
  { ref: 'organizations_website' },
)

export type OrganizationsWebsite = Static<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'The google apps domain to link this org to.' }),
    ),
  },
  { ref: 'prefs_associatedDomain' },
)

export type PrefsAssociatedDomain = Static<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A standard background name, or the id of a custom background' }),
    ),
  },
  { ref: 'prefs_background' },
)

export type PrefsBackground = Static<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: admin, none or org' })) },
  { ref: 'prefs_boardVisibilityRestrict' },
)

export type PrefsBoardVisibilityRestrict = Static<typeof PrefsBoardVisibilityRestrictSchema>

export const PrefsCalendarFeedEnabledSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'prefs_calendarFeedEnabled' },
)

export type PrefsCalendarFeedEnabled = Static<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: pirate or regular' })) },
  { ref: 'prefs_cardAging' },
)

export type PrefsCardAging = Static<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'prefs_cardCovers' },
)

export type PrefsCardCovers = Static<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'prefs_colorBlind' },
)

export type PrefsColorBlind = Static<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
  },
  { ref: 'prefs_comments' },
)

export type PrefsComments = Static<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'prefs_externalMembersDisabled' },
)

export type PrefsExternalMembersDisabled = Static<typeof PrefsExternalMembersDisabledSchema>

export const PrefsGoogleAppsVersionSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a number from 1 to 2' })) },
  { ref: 'prefs_googleAppsVersion' },
)

export type PrefsGoogleAppsVersion = Static<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: admins or members' })) },
  { ref: 'prefs_invitations' },
)

export type PrefsInvitations = Static<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 255' })) },
  { ref: 'prefs_locale' },
)

export type PrefsLocale = Static<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: '-1 (disabled), 1 or 60' })) },
  { ref: 'prefs_minutesBetweenSummaries' },
)

export type PrefsMinutesBetweenSummaries = Static<typeof PrefsMinutesBetweenSummariesSchema>

export const PrefsOrgInviteRestrictSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'An email address with optional expansion tokens' }),
    ),
  },
  { ref: 'prefs_orgInviteRestrict' },
)

export type PrefsOrgInviteRestrict = Static<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: private or public' })) },
  { ref: 'prefs_permissionLevel' },
)

export type PrefsPermissionLevel = Static<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'prefs_selfJoin' },
)

export type PrefsSelfJoin = Static<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'One of: disabled, members, observers, org or public' }),
    ),
  },
  { ref: 'prefs_voting' },
)

export type PrefsVoting = Static<typeof PrefsVotingSchema>

export const SessionsSchema = Type.Object(
  {
    idBoard: Type.Optional(
      Type.String({
        description:
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'One of: active, disconnected or idle' })),
  },
  { ref: 'sessions' },
)

export type Sessions = Static<typeof SessionsSchema>

export const SessionsStatusSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'One of: active, disconnected or idle' })) },
  { ref: 'sessions_status' },
)

export type SessionsStatus = Static<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = Type.Object(
  {
    callbackURL: Type.Optional(
      Type.String({ description: 'A valid URL that is reachable with a HEAD request' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    idModel: Type.Optional(Type.String({ description: 'id of the model to be monitored' })),
  },
  { ref: 'tokens_webhooks' },
)

export type TokensWebhooks = Static<typeof TokensWebhooksSchema>

export const WebhooksSchema = Type.Object(
  {
    active: Type.Optional(Type.String({ description: ' true or false' })),
    callbackURL: Type.Optional(
      Type.String({ description: 'A valid URL that is reachable with a HEAD request' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'a string with a length from 0 to 16384' }),
    ),
    idModel: Type.Optional(Type.String({ description: 'id of the model that should be hooked' })),
  },
  { ref: 'webhooks' },
)

export type Webhooks = Static<typeof WebhooksSchema>

export const WebhooksActiveSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: ' true or false' })) },
  { ref: 'webhooks_active' },
)

export type WebhooksActive = Static<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({ description: 'A valid URL that is reachable with a HEAD request' }),
    ),
  },
  { ref: 'webhooks_callbackURL' },
)

export type WebhooksCallbackURL = Static<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'a string with a length from 0 to 16384' })) },
  { ref: 'webhooks_description' },
)

export type WebhooksDescription = Static<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = Type.Object(
  { value: Type.Optional(Type.String({ description: 'id of the model to be monitored' })) },
  { ref: 'webhooks_idModel' },
)

export type WebhooksIdModel = Static<typeof WebhooksIdModelSchema>

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
export const ApiTokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const BoardsMembersRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BoardsMembersSchema)) } },
  description: 'Attributes of "Boards Members" to be updated.',
  required: true,
}
export const OrganizationsMembersRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrganizationsMembersSchema)) },
  },
  description: 'Attributes of "Organizations Members" to be updated.',
  required: true,
}
export const PrefsBoardVisibilityRestrictRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PrefsBoardVisibilityRestrictSchema)),
    },
  },
  description: 'Attributes of "Prefs Board Visibility Restrict" to be updated.',
  required: true,
}
export const PrefsPermissionLevelRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PrefsPermissionLevelSchema)) },
  },
  description: 'Attributes of "Prefs Permission Level" to be updated.',
  required: true,
}
export const WebhooksRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhooksSchema)) } },
  description: 'Attributes of "Webhooks" to be updated.',
  required: true,
}
