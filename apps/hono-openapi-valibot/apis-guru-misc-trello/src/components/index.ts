import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ActionsSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
  ),
  v.metadata({ ref: 'actions' }),
)

export type Actions = v.InferOutput<typeof ActionsSchema>

export const ActionsCommentsSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
  ),
  v.metadata({ ref: 'actions_comments' }),
)

export type ActionsComments = v.InferOutput<typeof ActionsCommentsSchema>

export const ActionsTextSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'actions_text' }),
)

export type ActionsText = v.InferOutput<typeof ActionsTextSchema>

export const BoardsSchema = v.pipe(
  v.partial(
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
      'labelNames/blue': v.pipe(
        v.string(),
        v.description('a string with a length from 0 to 16384'),
      ),
      'labelNames/green': v.pipe(
        v.string(),
        v.description('a string with a length from 0 to 16384'),
      ),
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
  ),
  v.metadata({ ref: 'boards' }),
)

export type Boards = v.InferOutput<typeof BoardsSchema>

export const BoardsChecklistsSchema = v.pipe(
  v.partial(
    v.object({ name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
  ),
  v.metadata({ ref: 'boards_checklists' }),
)

export type BoardsChecklists = v.InferOutput<typeof BoardsChecklistsSchema>

export const BoardsClosedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'boards_closed' }),
)

export type BoardsClosed = v.InferOutput<typeof BoardsClosedSchema>

export const BoardsDescSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'boards_desc' }),
)

export type BoardsDesc = v.InferOutput<typeof BoardsDescSchema>

export const BoardsIdOrganizationSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'boards_idOrganization' }),
)

export type BoardsIdOrganization = v.InferOutput<typeof BoardsIdOrganizationSchema>

export const BoardsLabelsSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.description('A valid label color or null')),
      name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'boards_labels' }),
)

export type BoardsLabels = v.InferOutput<typeof BoardsLabelsSchema>

export const BoardsListsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'boards_lists' }),
)

export type BoardsLists = v.InferOutput<typeof BoardsListsSchema>

export const BoardsMembersSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('An email address')),
      fullName: v.pipe(
        v.string(),
        v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
      ),
      type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
    }),
  ),
  v.metadata({ ref: 'boards_members' }),
)

export type BoardsMembers = v.InferOutput<typeof BoardsMembersSchema>

export const BoardsMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      member_fields: v.pipe(
        v.string(),
        v.description(
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        ),
      ),
      type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
    }),
  ),
  v.metadata({ ref: 'boards_memberships' }),
)

export type BoardsMemberships = v.InferOutput<typeof BoardsMembershipsSchema>

export const BoardsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'boards_name' }),
)

export type BoardsName = v.InferOutput<typeof BoardsNameSchema>

export const BoardsPowerUpsSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
    }),
  ),
  v.metadata({ ref: 'boards_powerUps' }),
)

export type BoardsPowerUps = v.InferOutput<typeof BoardsPowerUpsSchema>

export const BoardsSubscribedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'boards_subscribed' }),
)

export type BoardsSubscribed = v.InferOutput<typeof BoardsSubscribedSchema>

export const CardsSchema = v.pipe(
  v.partial(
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
      idCardSource: v.pipe(
        v.string(),
        v.description('The id of the card to copy into a new card.'),
      ),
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
        v.description(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
        ),
      ),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      subscribed: v.pipe(v.string(), v.description(' true or false')),
      urlSource: v.pipe(
        v.string(),
        v.description('A URL starting with http:// or https:// or null'),
      ),
    }),
  ),
  v.metadata({ ref: 'cards' }),
)

export type Cards = v.InferOutput<typeof CardsSchema>

export const CardsActionsCommentsSchema = v.pipe(
  v.partial(
    v.object({ text: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')) }),
  ),
  v.metadata({ ref: 'cards_actions_comments' }),
)

export type CardsActionsComments = v.InferOutput<typeof CardsActionsCommentsSchema>

export const CardsAttachmentsSchema = v.pipe(
  v.partial(
    v.object({
      file: v.pipe(v.string(), v.description('A file')),
      mimeType: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
      name: v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
      url: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
    }),
  ),
  v.metadata({ ref: 'cards_attachments' }),
)

export type CardsAttachments = v.InferOutput<typeof CardsAttachmentsSchema>

export const CardsChecklistCheckItemSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'cards_checklist_checkItem' }),
)

export type CardsChecklistCheckItem = v.InferOutput<typeof CardsChecklistCheckItemSchema>

export const CardsChecklistCheckItemNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'cards_checklist_checkItem_name' }),
)

export type CardsChecklistCheckItemName = v.InferOutput<typeof CardsChecklistCheckItemNameSchema>

export const CardsChecklistCheckItemPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'cards_checklist_checkItem_pos' }),
)

export type CardsChecklistCheckItemPos = v.InferOutput<typeof CardsChecklistCheckItemPosSchema>

export const CardsChecklistCheckItemStateSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
    }),
  ),
  v.metadata({ ref: 'cards_checklist_checkItem_state' }),
)

export type CardsChecklistCheckItemState = v.InferOutput<typeof CardsChecklistCheckItemStateSchema>

export const CardsChecklistIdChecklistCurrentCheckItemSchema = v.pipe(
  v.partial(
    v.object({
      idChecklist: v.pipe(v.string(), v.description('An id, or null')),
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      state: v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
    }),
  ),
  v.metadata({ ref: 'cards_checklist_idChecklistCurrent_checkItem' }),
)

export type CardsChecklistIdChecklistCurrentCheckItem = v.InferOutput<
  typeof CardsChecklistIdChecklistCurrentCheckItemSchema
>

export const CardsChecklistsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'cards_checklists' }),
)

export type CardsChecklists = v.InferOutput<typeof CardsChecklistsSchema>

export const CardsClosedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'cards_closed' }),
)

export type CardsClosed = v.InferOutput<typeof CardsClosedSchema>

export const CardsDescSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'cards_desc' }),
)

export type CardsDesc = v.InferOutput<typeof CardsDescSchema>

export const CardsDueSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('A date, or null')) })),
  v.metadata({ ref: 'cards_due' }),
)

export type CardsDue = v.InferOutput<typeof CardsDueSchema>

export const CardsIdAttachmentCoverSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'cards_idAttachmentCover' }),
)

export type CardsIdAttachmentCover = v.InferOutput<typeof CardsIdAttachmentCoverSchema>

export const CardsIdBoardSchema = v.pipe(
  v.partial(
    v.object({
      idList: v.pipe(
        v.string(),
        v.description('id of the list that the card should be moved to on the new board'),
      ),
      value: v.pipe(v.string(), v.description('id of the board the card should be moved to')),
    }),
  ),
  v.metadata({ ref: 'cards_idBoard' }),
)

export type CardsIdBoard = v.InferOutput<typeof CardsIdBoardSchema>

export const CardsIdLabelsSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('The id of the label to add')) })),
  v.metadata({ ref: 'cards_idLabels' }),
)

export type CardsIdLabels = v.InferOutput<typeof CardsIdLabelsSchema>

export const CardsIdListSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('id of the list the card should be moved to')),
    }),
  ),
  v.metadata({ ref: 'cards_idList' }),
)

export type CardsIdList = v.InferOutput<typeof CardsIdListSchema>

export const CardsIdMembersSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('The id of the member to add to the card')),
    }),
  ),
  v.metadata({ ref: 'cards_idMembers' }),
)

export type CardsIdMembers = v.InferOutput<typeof CardsIdMembersSchema>

export const CardsLabelsSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.description('A valid label color or null')),
      name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      value: v.pipe(
        v.string(),
        v.description(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'cards_labels' }),
)

export type CardsLabels = v.InferOutput<typeof CardsLabelsSchema>

export const CardsMembersVotedSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('The id of the member to vote &#39;yes&#39; on the card'),
      ),
    }),
  ),
  v.metadata({ ref: 'cards_membersVoted' }),
)

export type CardsMembersVoted = v.InferOutput<typeof CardsMembersVotedSchema>

export const CardsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'cards_name' }),
)

export type CardsName = v.InferOutput<typeof CardsNameSchema>

export const CardsPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'cards_pos' }),
)

export type CardsPos = v.InferOutput<typeof CardsPosSchema>

export const CardsStickersSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      left: v.pipe(v.string(), v.description('undefined')),
      rotate: v.pipe(v.string(), v.description('undefined')),
      top: v.pipe(v.string(), v.description('undefined')),
      zIndex: v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
    }),
  ),
  v.metadata({ ref: 'cards_stickers' }),
)

export type CardsStickers = v.InferOutput<typeof CardsStickersSchema>

export const CardsSubscribedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'cards_subscribed' }),
)

export type CardsSubscribed = v.InferOutput<typeof CardsSubscribedSchema>

export const ChecklistsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'checklists' }),
)

export type Checklists = v.InferOutput<typeof ChecklistsSchema>

export const ChecklistsCheckItemsSchema = v.pipe(
  v.partial(
    v.object({
      checked: v.pipe(v.string(), v.description(' true or false')),
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'checklists_checkItems' }),
)

export type ChecklistsCheckItems = v.InferOutput<typeof ChecklistsCheckItemsSchema>

export const ChecklistsIdCardSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('The id of the card that the checklist is on')),
    }),
  ),
  v.metadata({ ref: 'checklists_idCard' }),
)

export type ChecklistsIdCard = v.InferOutput<typeof ChecklistsIdCardSchema>

export const ChecklistsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'checklists_name' }),
)

export type ChecklistsName = v.InferOutput<typeof ChecklistsNameSchema>

export const ChecklistsPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'checklists_pos' }),
)

export type ChecklistsPos = v.InferOutput<typeof ChecklistsPosSchema>

export const LabelNamesBlueSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_blue' }),
)

export type LabelNamesBlue = v.InferOutput<typeof LabelNamesBlueSchema>

export const LabelNamesGreenSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_green' }),
)

export type LabelNamesGreen = v.InferOutput<typeof LabelNamesGreenSchema>

export const LabelNamesOrangeSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_orange' }),
)

export type LabelNamesOrange = v.InferOutput<typeof LabelNamesOrangeSchema>

export const LabelNamesPurpleSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_purple' }),
)

export type LabelNamesPurple = v.InferOutput<typeof LabelNamesPurpleSchema>

export const LabelNamesRedSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_red' }),
)

export type LabelNamesRed = v.InferOutput<typeof LabelNamesRedSchema>

export const LabelNamesYellowSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labelNames_yellow' }),
)

export type LabelNamesYellow = v.InferOutput<typeof LabelNamesYellowSchema>

export const LabelsSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.description('A valid label color or null')),
      idBoard: v.pipe(v.string(), v.description('An id')),
      name: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labels' }),
)

export type Labels = v.InferOutput<typeof LabelsSchema>

export const LabelsColorSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('A valid label color or null')) })),
  v.metadata({ ref: 'labels_color' }),
)

export type LabelsColor = v.InferOutput<typeof LabelsColorSchema>

export const LabelsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'labels_name' }),
)

export type LabelsName = v.InferOutput<typeof LabelsNameSchema>

export const ListsSchema = v.pipe(
  v.partial(
    v.object({
      closed: v.pipe(v.string(), v.description(' true or false')),
      idBoard: v.pipe(
        v.string(),
        v.description('id of the board that the list should be added to'),
      ),
      idListSource: v.pipe(
        v.string(),
        v.description('The id of the list to copy into a new list.'),
      ),
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      subscribed: v.pipe(v.string(), v.description(' true or false')),
    }),
  ),
  v.metadata({ ref: 'lists' }),
)

export type Lists = v.InferOutput<typeof ListsSchema>

export const ListsCardsSchema = v.pipe(
  v.partial(
    v.object({
      desc: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      due: v.pipe(v.string(), v.description('A date, or null')),
      idMembers: v.pipe(
        v.string(),
        v.description('A comma-separated list of objectIds, 24-character hex strings'),
      ),
      labels: v.pipe(
        v.string(),
        v.description(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      ),
      name: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'lists_cards' }),
)

export type ListsCards = v.InferOutput<typeof ListsCardsSchema>

export const ListsClosedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'lists_closed' }),
)

export type ListsClosed = v.InferOutput<typeof ListsClosedSchema>

export const ListsIdBoardSchema = v.pipe(
  v.partial(
    v.object({
      pos: v.pipe(v.string(), v.description('position of the list on the new board')),
      value: v.pipe(v.string(), v.description('id of the board the list should be moved to')),
    }),
  ),
  v.metadata({ ref: 'lists_idBoard' }),
)

export type ListsIdBoard = v.InferOutput<typeof ListsIdBoardSchema>

export const ListsMoveAllCardsSchema = v.pipe(
  v.partial(
    v.object({
      idBoard: v.pipe(
        v.string(),
        v.description('id of the board that the cards should be moved to'),
      ),
    }),
  ),
  v.metadata({ ref: 'lists_moveAllCards' }),
)

export type ListsMoveAllCards = v.InferOutput<typeof ListsMoveAllCardsSchema>

export const ListsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'lists_name' }),
)

export type ListsName = v.InferOutput<typeof ListsNameSchema>

export const ListsPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'lists_pos' }),
)

export type ListsPos = v.InferOutput<typeof ListsPosSchema>

export const ListsSubscribedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'lists_subscribed' }),
)

export type ListsSubscribed = v.InferOutput<typeof ListsSubscribedSchema>

export const MembersSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'members' }),
)

export type Members = v.InferOutput<typeof MembersSchema>

export const MembersAvatarSchema = v.pipe(
  v.partial(v.object({ file: v.pipe(v.string(), v.description('A file')) })),
  v.metadata({ ref: 'members_avatar' }),
)

export type MembersAvatar = v.InferOutput<typeof MembersAvatarSchema>

export const MembersAvatarSourceSchema = v.pipe(
  v.partial(
    v.object({ value: v.pipe(v.string(), v.description('One of: gravatar, none or upload')) }),
  ),
  v.metadata({ ref: 'members_avatarSource' }),
)

export type MembersAvatarSource = v.InferOutput<typeof MembersAvatarSourceSchema>

export const MembersBioSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'members_bio' }),
)

export type MembersBio = v.InferOutput<typeof MembersBioSchema>

export const MembersBoardBackgroundsSchema = v.pipe(
  v.partial(
    v.object({
      brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
      file: v.pipe(v.string(), v.description('A file')),
      tile: v.pipe(v.string(), v.description(' true or false')),
    }),
  ),
  v.metadata({ ref: 'members_boardBackgrounds' }),
)

export type MembersBoardBackgrounds = v.InferOutput<typeof MembersBoardBackgroundsSchema>

export const MembersBoardStarsSchema = v.pipe(
  v.partial(
    v.object({
      idBoard: v.pipe(v.string(), v.description('The id of the board to star')),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'members_boardStars' }),
)

export type MembersBoardStars = v.InferOutput<typeof MembersBoardStarsSchema>

export const MembersBoardStarsIdBoardSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('An id')) })),
  v.metadata({ ref: 'members_boardStars_idBoard' }),
)

export type MembersBoardStarsIdBoard = v.InferOutput<typeof MembersBoardStarsIdBoardSchema>

export const MembersBoardStarsPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'members_boardStars_pos' }),
)

export type MembersBoardStarsPos = v.InferOutput<typeof MembersBoardStarsPosSchema>

export const MembersCustomBoardBackgroundsSchema = v.pipe(
  v.partial(
    v.object({
      brightness: v.pipe(v.string(), v.description('One of: dark, light or unknown')),
      file: v.pipe(v.string(), v.description('A file')),
      tile: v.pipe(v.string(), v.description(' true or false')),
    }),
  ),
  v.metadata({ ref: 'members_customBoardBackgrounds' }),
)

export type MembersCustomBoardBackgrounds = v.InferOutput<
  typeof MembersCustomBoardBackgroundsSchema
>

export const MembersCustomEmojiSchema = v.pipe(
  v.partial(
    v.object({
      file: v.pipe(v.string(), v.description('A file')),
      name: v.pipe(v.string(), v.description('a string with a length from 2 to 64')),
    }),
  ),
  v.metadata({ ref: 'members_customEmoji' }),
)

export type MembersCustomEmoji = v.InferOutput<typeof MembersCustomEmojiSchema>

export const MembersCustomStickersSchema = v.pipe(
  v.partial(v.object({ file: v.pipe(v.string(), v.description('A file')) })),
  v.metadata({ ref: 'members_customStickers' }),
)

export type MembersCustomStickers = v.InferOutput<typeof MembersCustomStickersSchema>

export const MembersFullNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
      ),
    }),
  ),
  v.metadata({ ref: 'members_fullName' }),
)

export type MembersFullName = v.InferOutput<typeof MembersFullNameSchema>

export const MembersInitialsSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
      ),
    }),
  ),
  v.metadata({ ref: 'members_initials' }),
)

export type MembersInitials = v.InferOutput<typeof MembersInitialsSchema>

export const MembersOneTimeMessagesDismissedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('Type of message dismissed')) })),
  v.metadata({ ref: 'members_oneTimeMessagesDismissed' }),
)

export type MembersOneTimeMessagesDismissed = v.InferOutput<
  typeof MembersOneTimeMessagesDismissedSchema
>

export const MembersSavedSearchesSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('A non-empty string with at least one non-space character'),
      ),
      pos: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      query: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'members_savedSearches' }),
)

export type MembersSavedSearches = v.InferOutput<typeof MembersSavedSearchesSchema>

export const MembersSavedSearchesNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('A non-empty string with at least one non-space character'),
      ),
    }),
  ),
  v.metadata({ ref: 'members_savedSearches_name' }),
)

export type MembersSavedSearchesName = v.InferOutput<typeof MembersSavedSearchesNameSchema>

export const MembersSavedSearchesPosSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
    }),
  ),
  v.metadata({ ref: 'members_savedSearches_pos' }),
)

export type MembersSavedSearchesPos = v.InferOutput<typeof MembersSavedSearchesPosSchema>

export const MembersSavedSearchesQuerySchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
    }),
  ),
  v.metadata({ ref: 'members_savedSearches_query' }),
)

export type MembersSavedSearchesQuery = v.InferOutput<typeof MembersSavedSearchesQuerySchema>

export const MembersUsernameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'members_username' }),
)

export type MembersUsername = v.InferOutput<typeof MembersUsernameSchema>

export const MyPrefsEmailPositionSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('One of: bottom or top')) })),
  v.metadata({ ref: 'myPrefs_emailPosition' }),
)

export type MyPrefsEmailPosition = v.InferOutput<typeof MyPrefsEmailPositionSchema>

export const MyPrefsIdEmailListSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('An id')) })),
  v.metadata({ ref: 'myPrefs_idEmailList' }),
)

export type MyPrefsIdEmailList = v.InferOutput<typeof MyPrefsIdEmailListSchema>

export const MyPrefsShowListGuideSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'myPrefs_showListGuide' }),
)

export type MyPrefsShowListGuide = v.InferOutput<typeof MyPrefsShowListGuideSchema>

export const MyPrefsShowSidebarSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'myPrefs_showSidebar' }),
)

export type MyPrefsShowSidebar = v.InferOutput<typeof MyPrefsShowSidebarSchema>

export const MyPrefsShowSidebarActivitySchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'myPrefs_showSidebarActivity' }),
)

export type MyPrefsShowSidebarActivity = v.InferOutput<typeof MyPrefsShowSidebarActivitySchema>

export const MyPrefsShowSidebarBoardActionsSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'myPrefs_showSidebarBoardActions' }),
)

export type MyPrefsShowSidebarBoardActions = v.InferOutput<
  typeof MyPrefsShowSidebarBoardActionsSchema
>

export const MyPrefsShowSidebarMembersSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'myPrefs_showSidebarMembers' }),
)

export type MyPrefsShowSidebarMembers = v.InferOutput<typeof MyPrefsShowSidebarMembersSchema>

export const NotificationsSchema = v.pipe(
  v.partial(v.object({ unread: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'notifications' }),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const NotificationsUnreadSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'notifications_unread' }),
)

export type NotificationsUnread = v.InferOutput<typeof NotificationsUnreadSchema>

export const OrganizationsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'organizations' }),
)

export type Organizations = v.InferOutput<typeof OrganizationsSchema>

export const OrganizationsDescSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'organizations_desc' }),
)

export type OrganizationsDesc = v.InferOutput<typeof OrganizationsDescSchema>

export const OrganizationsDisplayNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
      ),
    }),
  ),
  v.metadata({ ref: 'organizations_displayName' }),
)

export type OrganizationsDisplayName = v.InferOutput<typeof OrganizationsDisplayNameSchema>

export const OrganizationsLogoSchema = v.pipe(
  v.partial(v.object({ file: v.pipe(v.string(), v.description('A file')) })),
  v.metadata({ ref: 'organizations_logo' }),
)

export type OrganizationsLogo = v.InferOutput<typeof OrganizationsLogoSchema>

export const OrganizationsMembersSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('An email address')),
      fullName: v.pipe(
        v.string(),
        v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
      ),
      type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
    }),
  ),
  v.metadata({ ref: 'organizations_members' }),
)

export type OrganizationsMembers = v.InferOutput<typeof OrganizationsMembersSchema>

export const OrganizationsMembersDeactivatedSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'organizations_members_deactivated' }),
)

export type OrganizationsMembersDeactivated = v.InferOutput<
  typeof OrganizationsMembersDeactivatedSchema
>

export const OrganizationsMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      member_fields: v.pipe(
        v.string(),
        v.description(
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        ),
      ),
      type: v.pipe(v.string(), v.description('One of: admin, normal or observer')),
    }),
  ),
  v.metadata({ ref: 'organizations_memberships' }),
)

export type OrganizationsMemberships = v.InferOutput<typeof OrganizationsMembershipsSchema>

export const OrganizationsNameSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'organizations_name' }),
)

export type OrganizationsName = v.InferOutput<typeof OrganizationsNameSchema>

export const OrganizationsWebsiteSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
    }),
  ),
  v.metadata({ ref: 'organizations_website' }),
)

export type OrganizationsWebsite = v.InferOutput<typeof OrganizationsWebsiteSchema>

export const PrefsAssociatedDomainSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
    }),
  ),
  v.metadata({ ref: 'prefs_associatedDomain' }),
)

export type PrefsAssociatedDomain = v.InferOutput<typeof PrefsAssociatedDomainSchema>

export const PrefsBackgroundSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('A standard background name, or the id of a custom background'),
      ),
    }),
  ),
  v.metadata({ ref: 'prefs_background' }),
)

export type PrefsBackground = v.InferOutput<typeof PrefsBackgroundSchema>

export const PrefsBoardVisibilityRestrictSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('One of: admin, none or org')) })),
  v.metadata({ ref: 'prefs_boardVisibilityRestrict' }),
)

export type PrefsBoardVisibilityRestrict = v.InferOutput<typeof PrefsBoardVisibilityRestrictSchema>

export const PrefsCalendarFeedEnabledSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'prefs_calendarFeedEnabled' }),
)

export type PrefsCalendarFeedEnabled = v.InferOutput<typeof PrefsCalendarFeedEnabledSchema>

export const PrefsCardAgingSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('One of: pirate or regular')) })),
  v.metadata({ ref: 'prefs_cardAging' }),
)

export type PrefsCardAging = v.InferOutput<typeof PrefsCardAgingSchema>

export const PrefsCardCoversSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'prefs_cardCovers' }),
)

export type PrefsCardCovers = v.InferOutput<typeof PrefsCardCoversSchema>

export const PrefsColorBlindSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'prefs_colorBlind' }),
)

export type PrefsColorBlind = v.InferOutput<typeof PrefsColorBlindSchema>

export const PrefsCommentsSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('One of: disabled, members, observers, org or public'),
      ),
    }),
  ),
  v.metadata({ ref: 'prefs_comments' }),
)

export type PrefsComments = v.InferOutput<typeof PrefsCommentsSchema>

export const PrefsExternalMembersDisabledSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'prefs_externalMembersDisabled' }),
)

export type PrefsExternalMembersDisabled = v.InferOutput<typeof PrefsExternalMembersDisabledSchema>

export const PrefsGoogleAppsVersionSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('a number from 1 to 2')) })),
  v.metadata({ ref: 'prefs_googleAppsVersion' }),
)

export type PrefsGoogleAppsVersion = v.InferOutput<typeof PrefsGoogleAppsVersionSchema>

export const PrefsInvitationsSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('One of: admins or members')) })),
  v.metadata({ ref: 'prefs_invitations' }),
)

export type PrefsInvitations = v.InferOutput<typeof PrefsInvitationsSchema>

export const PrefsLocaleSchema = v.pipe(
  v.partial(
    v.object({ value: v.pipe(v.string(), v.description('a string with a length from 0 to 255')) }),
  ),
  v.metadata({ ref: 'prefs_locale' }),
)

export type PrefsLocale = v.InferOutput<typeof PrefsLocaleSchema>

export const PrefsMinutesBetweenSummariesSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')) })),
  v.metadata({ ref: 'prefs_minutesBetweenSummaries' }),
)

export type PrefsMinutesBetweenSummaries = v.InferOutput<typeof PrefsMinutesBetweenSummariesSchema>

export const PrefsOrgInviteRestrictSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
    }),
  ),
  v.metadata({ ref: 'prefs_orgInviteRestrict' }),
)

export type PrefsOrgInviteRestrict = v.InferOutput<typeof PrefsOrgInviteRestrictSchema>

export const PrefsPermissionLevelSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description('One of: private or public')) })),
  v.metadata({ ref: 'prefs_permissionLevel' }),
)

export type PrefsPermissionLevel = v.InferOutput<typeof PrefsPermissionLevelSchema>

export const PrefsSelfJoinSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'prefs_selfJoin' }),
)

export type PrefsSelfJoin = v.InferOutput<typeof PrefsSelfJoinSchema>

export const PrefsVotingSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description('One of: disabled, members, observers, org or public'),
      ),
    }),
  ),
  v.metadata({ ref: 'prefs_voting' }),
)

export type PrefsVoting = v.InferOutput<typeof PrefsVotingSchema>

export const SessionsSchema = v.pipe(
  v.partial(
    v.object({
      idBoard: v.pipe(
        v.string(),
        v.description(
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        ),
      ),
      status: v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
    }),
  ),
  v.metadata({ ref: 'sessions' }),
)

export type Sessions = v.InferOutput<typeof SessionsSchema>

export const SessionsStatusSchema = v.pipe(
  v.partial(
    v.object({ value: v.pipe(v.string(), v.description('One of: active, disconnected or idle')) }),
  ),
  v.metadata({ ref: 'sessions_status' }),
)

export type SessionsStatus = v.InferOutput<typeof SessionsStatusSchema>

export const TokensWebhooksSchema = v.pipe(
  v.partial(
    v.object({
      callbackURL: v.pipe(
        v.string(),
        v.description('A valid URL that is reachable with a HEAD request'),
      ),
      description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      idModel: v.pipe(v.string(), v.description('id of the model to be monitored')),
    }),
  ),
  v.metadata({ ref: 'tokens_webhooks' }),
)

export type TokensWebhooks = v.InferOutput<typeof TokensWebhooksSchema>

export const WebhooksSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(v.string(), v.description(' true or false')),
      callbackURL: v.pipe(
        v.string(),
        v.description('A valid URL that is reachable with a HEAD request'),
      ),
      description: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      idModel: v.pipe(v.string(), v.description('id of the model that should be hooked')),
    }),
  ),
  v.metadata({ ref: 'webhooks' }),
)

export type Webhooks = v.InferOutput<typeof WebhooksSchema>

export const WebhooksActiveSchema = v.pipe(
  v.partial(v.object({ value: v.pipe(v.string(), v.description(' true or false')) })),
  v.metadata({ ref: 'webhooks_active' }),
)

export type WebhooksActive = v.InferOutput<typeof WebhooksActiveSchema>

export const WebhooksCallbackURLSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
    }),
  ),
  v.metadata({ ref: 'webhooks_callbackURL' }),
)

export type WebhooksCallbackURL = v.InferOutput<typeof WebhooksCallbackURLSchema>

export const WebhooksDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
    }),
  ),
  v.metadata({ ref: 'webhooks_description' }),
)

export type WebhooksDescription = v.InferOutput<typeof WebhooksDescriptionSchema>

export const WebhooksIdModelSchema = v.pipe(
  v.partial(
    v.object({ value: v.pipe(v.string(), v.description('id of the model to be monitored')) }),
  ),
  v.metadata({ ref: 'webhooks_idModel' }),
)

export type WebhooksIdModel = v.InferOutput<typeof WebhooksIdModelSchema>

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
