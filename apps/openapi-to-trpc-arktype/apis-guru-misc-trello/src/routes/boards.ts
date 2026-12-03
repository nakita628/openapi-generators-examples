import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const boardsRouter = t.router({
  postBoards: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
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
        'prefs/comments?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs/invitations?': type('string').describe('One of: admins or members'),
        'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
        'prefs/selfJoin?': type('string').describe(' true or false'),
        'prefs/voting?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
        'prefs_cardCovers?': type('string').describe(' true or false'),
        'prefs_comments?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs_invitations?': type('string').describe('One of: admins or members'),
        'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
        'prefs_selfJoin?': type('string').describe(' true or false'),
        'prefs_voting?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'subscribed?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoard: t.procedure
    .input(
      type({
        idBoard: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoard: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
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
        'prefs/comments?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs/invitations?': type('string').describe('One of: admins or members'),
        'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
        'prefs/selfJoin?': type('string').describe(' true or false'),
        'prefs/voting?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
        'prefs_cardCovers?': type('string').describe(' true or false'),
        'prefs_comments?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'prefs_invitations?': type('string').describe('One of: admins or members'),
        'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
        'prefs_selfJoin?': type('string').describe(' true or false'),
        'prefs_voting?': type('string').describe(
          'One of: disabled, members, observers, org or public',
        ),
        'subscribed?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardActions: t.procedure
    .input(
      type({
        idBoard: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardBoardStars: t.procedure
    .input(type({ idBoard: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardCalendarKeyGenerate: t.procedure
    .input(type({ idBoard: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCards: t.procedure
    .input(
      type({
        idBoard: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCardsFilter: t.procedure
    .input(type({ idBoard: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardCardsIdCard: t.procedure
    .input(
      type({
        idBoard: 'string',
        idCard: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardChecklists: t.procedure
    .input(
      type({
        idBoard: 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardChecklists: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'name?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardClosed: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardDeltas: t.procedure
    .input(
      type({
        idBoard: 'string',
        tags: 'string',
        ixLastUpdate: 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardDesc: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardEmailKeyGenerate: t.procedure
    .input(type({ idBoard: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardIdOrganization: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesBlue: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesGreen: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesOrange: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesPurple: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesRed: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardLabelNamesYellow: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLabels: t.procedure
    .input(
      type({
        idBoard: 'string',
        'fields?': 'string',
        'limit?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLabels: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'color?': type('string').describe('A valid label color or null'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLabelsIdLabel: t.procedure
    .input(
      type({
        idBoard: 'string',
        idLabel: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardLists: t.procedure
    .input(
      type({
        idBoard: 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardLists: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardListsFilter: t.procedure
    .input(type({ idBoard: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardMarkAsViewed: t.procedure
    .input(type({ idBoard: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembers: t.procedure
    .input(
      type({
        idBoard: 'string',
        'filter?': 'string',
        'fields?': 'string',
        'activity?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembers: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersFilter: t.procedure
    .input(type({ idBoard: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembersIdMember: t.procedure
    .input(
      type({
        idBoard: 'string',
        idMember: 'string',
        key: 'string',
        token: 'string',
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardMembersIdMember: t.procedure
    .input(type({ idBoard: 'string', idMember: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersIdMemberCards: t.procedure
    .input(
      type({
        idBoard: 'string',
        idMember: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersInvited: t.procedure
    .input(type({ idBoard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembersInvitedField: t.procedure
    .input(type({ idBoard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMemberships: t.procedure
    .input(
      type({
        idBoard: 'string',
        'filter?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      type({
        idBoard: 'string',
        idMembership: 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMembershipsIdMembership: t.procedure
    .input(
      type({
        idBoard: 'string',
        idMembership: 'string',
        key: 'string',
        token: 'string',
        'member_fields?': type('string').describe(
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardMyPrefs: t.procedure
    .input(type({ idBoard: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsEmailPosition: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: bottom or top'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsIdEmailList: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('An id'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowListGuide: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebar: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarActivity: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarBoardActions: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardMyPrefsShowSidebarMembers: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardName: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardOrganization: t.procedure
    .input(type({ idBoard: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardOrganizationField: t.procedure
    .input(type({ idBoard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPowerUps: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: calendar, cardAging, recap or voting'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPowerUpsPowerUp: t.procedure
    .input(type({ idBoard: 'string', powerUp: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsBackground: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A standard background name, or the id of a custom background',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCalendarFeedEnabled: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardAging: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: pirate or regular'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsCardCovers: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsComments: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: disabled, members, observers, org or public'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsInvitations: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: admins or members'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsPermissionLevel: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: private or public'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsSelfJoin: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardPrefsVoting: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: disabled, members, observers, org or public'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdBoardSubscribed: t.procedure
    .input(
      type({
        idBoard: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdBoardField: t.procedure
    .input(type({ idBoard: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
