import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  AppSchema,
  EndpointDeleteGroupsIDMembershipsSchema,
  EndpointDeleteGroupsMessagesIDSchema,
  EndpointGetGroupsSchema,
  EndpointGetGroupsIDSchema,
  EndpointGetGroupsIDMembershipsSchema,
  EndpointGetGroupsIDMessagesSchema,
  EndpointGetGroupsIDStatusesSchema,
  EndpointGetGroupsMessagesIDSchema,
  EndpointGetGroupsMessagesIDMetadataSchema,
  EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
  EndpointGetGroupsStatusesSchema,
  EndpointPatchGroupsIDSchema,
  EndpointPatchGroupsIDMembershipsSchema,
  EndpointPostGroupsSchema,
  EndpointPostGroupsIDMembershipsSchema,
  EndpointPostGroupsIDMessagesSchema,
  EndpointPostGroupsIDSchedulesSchema,
  EndpointPostGroupsMessagesIDMetadataSchema,
  EndpointPostGroupsMessagesMetadataFiltersSchema,
  EndpointPostGroupsSchedulesSchema,
  GroupSchema,
  GroupMessageSchema,
  GroupMessageDataSchema,
  MemberSchema,
  UserSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    App: AppSchema,
    EndpointDeleteGroupsIDMemberships: EndpointDeleteGroupsIDMembershipsSchema,
    EndpointDeleteGroupsMessagesID: EndpointDeleteGroupsMessagesIDSchema,
    EndpointGetGroups: EndpointGetGroupsSchema,
    EndpointGetGroupsID: EndpointGetGroupsIDSchema,
    EndpointGetGroupsIDMemberships: EndpointGetGroupsIDMembershipsSchema,
    EndpointGetGroupsIDMessages: EndpointGetGroupsIDMessagesSchema,
    EndpointGetGroupsIDStatuses: EndpointGetGroupsIDStatusesSchema,
    EndpointGetGroupsMessagesID: EndpointGetGroupsMessagesIDSchema,
    EndpointGetGroupsMessagesIDMetadata: EndpointGetGroupsMessagesIDMetadataSchema,
    EndpointGetGroupsMessagesIDMetadataCollections:
      EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
    EndpointGetGroupsStatuses: EndpointGetGroupsStatusesSchema,
    EndpointPatchGroupsID: EndpointPatchGroupsIDSchema,
    EndpointPatchGroupsIDMemberships: EndpointPatchGroupsIDMembershipsSchema,
    EndpointPostGroups: EndpointPostGroupsSchema,
    EndpointPostGroupsIDMemberships: EndpointPostGroupsIDMembershipsSchema,
    EndpointPostGroupsIDMessages: EndpointPostGroupsIDMessagesSchema,
    EndpointPostGroupsIDSchedules: EndpointPostGroupsIDSchedulesSchema,
    EndpointPostGroupsMessagesIDMetadata: EndpointPostGroupsMessagesIDMetadataSchema,
    EndpointPostGroupsMessagesMetadataFilters: EndpointPostGroupsMessagesMetadataFiltersSchema,
    EndpointPostGroupsSchedules: EndpointPostGroupsSchedulesSchema,
    Group: GroupSchema,
    GroupMessage: GroupMessageSchema,
    GroupMessageData: GroupMessageDataSchema,
    Member: MemberSchema,
    User: UserSchema,
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.getGroupsQuery,
    response: { 200: 'EndpointGetGroups' },
    detail: {
      tags: ['groups'],
      description:
        "Fetch an array of all groups that were created by users existing within the current access token's bubble. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed.",
      operationId: 'getGroups',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.postGroupsBody,
    response: { 200: 'EndpointPostGroups' },
    detail: {
      tags: ['groups'],
      description:
        "Create a new group for other members to join. Any user who is using an access token whose bubble you exist in can join your group provided it is not a private group. Private groups can only be joined by members who know its passphrase. Unlisted groups can be joined by anybody as long as they know the Group ID, but they are not referenced anywhere to non-members. Public groups can be joined by anybody, are discoverable, and anyone can see the public groups a user is a member of, provided the group owner exists in their access token's bubble. Groups each have their own discussions, transcripts, schedules, and ability to list and search their members.",
      operationId: 'postGroups',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .post('/groups/messages/metadata/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.postGroupsMessagesMetadataFiltersBody,
    response: { 200: 'EndpointPostGroupsMessagesMetadataFilters' },
    detail: {
      tags: ['groups'],
      description:
        'Paginated listing of messages filtered by arbitrary metadata criteria. Messages must match on all key/value pairs passed in. Messages may only match on one value of an array passed in. However, messages are sorted based on how many distinct values they match on (most matches first).',
      operationId: 'postGroupsMessagesMetadataFilters',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/groups/messages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsMessagesByIDParams,
    response: { 200: 'EndpointGetGroupsMessagesID' },
    detail: {
      tags: ['groups'],
      description:
        "Fetch an array of group messages. You can only retrieve messages authored by you or by users existing within the current access token's bubble.",
      operationId: 'getGroupsMessagesByID',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .delete('/groups/messages/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteGroupsMessagesByIDParams,
    response: { 200: 'EndpointDeleteGroupsMessagesID' },
    detail: {
      tags: ['groups'],
      description:
        'Delete an array of group messages. You must be the owner or moderator of the group.',
      operationId: 'deleteGroupsMessagesByID',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .get('/groups/messages/:ID/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsMessagesByIDMetadataParams,
    query: GroupsModel.getGroupsMessagesByIDMetadataQuery,
    response: { 200: 'EndpointGetGroupsMessagesIDMetadata' },
    detail: {
      tags: ['groups'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble.",
      operationId: 'getGroupsMessagesByIDMetadata',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/groups/messages/:ID/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postGroupsMessagesByIDMetadataParams,
    body: GroupsModel.postGroupsMessagesByIDMetadataBody,
    response: { 200: 'EndpointPostGroupsMessagesIDMetadata' },
    detail: {
      tags: ['groups'],
      description:
        "Attach one-to-many key/value pairs of metadata to a group message, so long as the user who authored the message exists within the current access token's bubble and you are a member of their group. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user who authored the message and who is also a member of the group the message belongs to; Bubbled metadata by anyone using an access token existing within the current bubble who is also a member of the group the message belongs to; User metadata by you, so long as you are using an access token which grants you access to the user who authored the message and you remain a member of the group; Private metadata by you, so long as you are using an access token existing within the current bubble and you remain a member of the group.",
      operationId: 'postGroupsMessagesByIDMetadata',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .get('/groups/messages/:ID/metadata/collections', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsMessagesByIDMetadataCollectionsParams,
    response: { 200: 'EndpointGetGroupsMessagesIDMetadataCollections' },
    detail: {
      tags: ['groups'],
      description:
        "Retrieve all key/value pairs attached to the current message that you have access to, so long as the user who created the group exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. Metadata will be grouped by key.",
      operationId: 'getGroupsMessagesByIDMetadataCollections',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/groups/schedules', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.postGroupsSchedulesBody,
    response: { 200: 'EndpointPostGroupsSchedules' },
    detail: {
      tags: ['groups'],
      description:
        "Paginated report of information about messages contributed by group and date. Only groups you're a member of and group messages authored by users the current access token has access to are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages.",
      operationId: 'postGroupsSchedules',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .get('/groups/statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.getGroupsStatusesQuery,
    response: { 200: 'EndpointGetGroupsStatuses' },
    detail: {
      tags: ['groups'],
      description:
        "Retrieve groups that were created by users within the current access token's bubble, along with your current relationship with the groups. The groups must be either Public or you must be a member of them. Unlisted and Private groups that you are not a member of are not listed. Optionally only retrieve groups that you are a member of.",
      operationId: 'getGroupsStatuses',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .get('/groups/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsByIDParams,
    response: { 200: 'EndpointGetGroupsID' },
    detail: {
      tags: ['groups'],
      description:
        "Fetch an array of groups. You can only retrieve groups created by users existing within the current access token's bubble.",
      operationId: 'getGroupsByID',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .patch('/groups/:ID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.patchGroupsByIDParams,
    body: GroupsModel.patchGroupsByIDBody,
    response: { 200: 'EndpointPatchGroupsID' },
    detail: {
      tags: ['groups'],
      description: 'Modify a group you previously created.',
      operationId: 'patchGroupsByID',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .get('/groups/:ID/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsByIDMembershipsParams,
    query: GroupsModel.getGroupsByIDMembershipsQuery,
    response: { 200: 'EndpointGetGroupsIDMemberships' },
    detail: {
      tags: ['groups'],
      description:
        "Fetch an array of users who are members of specific groups that you are also a member of. You can only retrieve users existing within the current access token's bubble.",
      operationId: 'getGroupsByIDMemberships',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/groups/:ID/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postGroupsByIDMembershipsParams,
    body: GroupsModel.postGroupsByIDMembershipsBody,
    response: { 200: 'EndpointPostGroupsIDMemberships' },
    detail: {
      tags: ['groups'],
      description:
        "Join a group that was created by a user who exists within the current access token's bubble, or join other users into a group that you created. If you are the group owner, you can pass in a user_id to create membership records for a user you are in a conversation with. The user must exist within the current access token's bubble. If the group is private, you must successfully pass in its passphrase in order to join. You can obtain the passphrase from the group's owner.",
      operationId: 'postGroupsByIDMemberships',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .delete('/groups/:ID/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteGroupsByIDMembershipsParams,
    response: { 200: 'EndpointDeleteGroupsIDMemberships' },
    detail: {
      tags: ['groups'],
      description:
        "Leave a group that you are a member of and that was created by a user who exists within the current access token's bubble.",
      operationId: 'deleteGroupsByIDMemberships',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .patch('/groups/:ID/memberships', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.patchGroupsByIDMembershipsParams,
    body: GroupsModel.patchGroupsByIDMembershipsBody,
    response: { 200: 'EndpointPatchGroupsIDMemberships' },
    detail: {
      tags: ['groups'],
      description:
        "Promote or demote a member's privileges within a group that you created. The user must exist within the current access token's bubble and be an existing member of the group.",
      operationId: 'patchGroupsByIDMemberships',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .get('/groups/:ID/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsByIDMessagesParams,
    query: GroupsModel.getGroupsByIDMessagesQuery,
    response: { 200: 'EndpointGetGroupsIDMessages' },
    detail: {
      tags: ['groups'],
      description:
        "Retrieve the last {limit} messages in the group, for messages authored by users within the current access token's bubble. If a timeout is 0 or greater, the batch is sorted oldest first. Otherwise, if timeout is a negative number, the transcript is paginated and sorted newest first. Specify a timeout for long polling (which delays the server sending back results for up to n seconds or until results are available, whichever comes first), or default to 0 for immediate results. Optionally record your status as online along with sharing the latest message you've seen with other group members. Optionally specify a gt_message_id to retrieve only messages with an ID greater than that specified (such as greater than the latest message ID received in the last poll). Optionally only poll for messages authored by other members of the group, and echo messages authored by you when sending, for a perceived increase in performance. Optionally only retrieve messages that were posted from within the current access token's bubble. Optionally specify a date formatted as YYYY-MM-DD to retrieve a transcript of messages from a single day. When record_seen is set to true, the new message count for the group is reset to zero.",
      operationId: 'getGroupsByIDMessages',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/groups/:ID/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postGroupsByIDMessagesParams,
    body: GroupsModel.postGroupsByIDMessagesBody,
    response: { 200: 'EndpointPostGroupsIDMessages' },
    detail: {
      tags: ['groups'],
      description:
        "Post a message to a group that you are a member of and that was created by a user who exists within the current access token's bubble. Optionally specify whether emoticons should be parsed into smiley images. Additionally, optionally attach a single metadata key/value pair to the group message upon submission.",
      operationId: 'postGroupsByIDMessages',
      security: [
        { explicit_flow: ['groups_read', 'groups_write'] },
        { implicit_flow: ['groups_read', 'groups_write'] },
      ],
    },
  })
  .post('/groups/:ID/schedules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postGroupsByIDSchedulesParams,
    body: GroupsModel.postGroupsByIDSchedulesBody,
    response: { 200: 'EndpointPostGroupsIDSchedules' },
    detail: {
      tags: ['groups'],
      description:
        "Paginated report of information about group messages contributed by conversation and date. Only groups you're a member of and group messages authored by users existing within the current access token's bubble are considered in the calculations. Optionally roll up all groups to retrieve one record per date. Optionally specify a date formatted as YYYY-MM-DD to retrieve information just from the single date, along with additional navigational information, which is useful when generating a transcript for a single day and wanting to reference the previous and next days there were messages within the group discussion(s).",
      operationId: 'postGroupsByIDSchedules',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .get('/groups/:ID/statuses', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsByIDStatusesParams,
    response: { 200: 'EndpointGetGroupsIDStatuses' },
    detail: {
      tags: ['groups'],
      description:
        "Status information about your current relationship with one or more groups you are a member of, provided the users who created the groups exist within the current access token's bubble.",
      operationId: 'getGroupsByIDStatuses',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
