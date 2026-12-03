import { Elysia } from 'elysia'
import {
  AddInboxThreadLabelsOptionsSchema,
  AttachmentSchema,
  CreateInboxDraftOptionsSchema,
  CreateInboxDraftResponseSuccessSchema,
  CreateInboxLabelOptionsSchema,
  CreateInboxLabelResponseSuccessSchema,
  CreateInboxOptionsSchema,
  CreateInboxResponseSuccessSchema,
  ForwardInboxThreadEmailOptionsSchema,
  ForwardInboxThreadEmailResponseSuccessSchema,
  InboxSchema,
  InboxAgentSchema,
  InboxDraftSchema,
  InboxDraftAttachmentSchema,
  InboxDraftAttachmentInputSchema,
  InboxDraftListItemSchema,
  InboxLabelSchema,
  InboxThreadSchema,
  InboxThreadEmailSchema,
  InboxThreadEmailAttachmentSchema,
  InboxThreadLabelSchema,
  InboxThreadLabelListSchema,
  InboxThreadSearchResultSchema,
  InboxThreadSummarySchema,
  ListInboxDraftsResponseSuccessSchema,
  ListInboxLabelsResponseSuccessSchema,
  ListInboxThreadEmailsResponseSuccessSchema,
  ListInboxThreadsResponseSuccessSchema,
  ListInboxesResponseSuccessSchema,
  RemoveInboxDraftResponseSuccessSchema,
  RemoveInboxLabelResponseSuccessSchema,
  RemoveInboxResponseSuccessSchema,
  RemoveInboxThreadResponseSuccessSchema,
  ReplyInboxThreadEmailOptionsSchema,
  ReplyInboxThreadEmailResponseSuccessSchema,
  SearchInboxThreadsResponseSuccessSchema,
  SendInboxDraftOptionsSchema,
  SendInboxDraftResponseSuccessSchema,
  SetInboxThreadLabelsOptionsSchema,
  UpdateInboxAgentOptionsSchema,
  UpdateInboxAgentResponseSuccessSchema,
  UpdateInboxDraftOptionsSchema,
  UpdateInboxDraftResponseSuccessSchema,
  UpdateInboxLabelOptionsSchema,
  UpdateInboxLabelResponseSuccessSchema,
  UpdateInboxOptionsSchema,
  UpdateInboxResponseSuccessSchema,
  UpdateInboxThreadOptionsSchema,
} from '../../components/schemas'
import { InboxesModel } from './model'

export const inboxes = new Elysia()
  .model({
    AddInboxThreadLabelsOptions: AddInboxThreadLabelsOptionsSchema,
    Attachment: AttachmentSchema,
    CreateInboxDraftOptions: CreateInboxDraftOptionsSchema,
    CreateInboxDraftResponseSuccess: CreateInboxDraftResponseSuccessSchema,
    CreateInboxLabelOptions: CreateInboxLabelOptionsSchema,
    CreateInboxLabelResponseSuccess: CreateInboxLabelResponseSuccessSchema,
    CreateInboxOptions: CreateInboxOptionsSchema,
    CreateInboxResponseSuccess: CreateInboxResponseSuccessSchema,
    ForwardInboxThreadEmailOptions: ForwardInboxThreadEmailOptionsSchema,
    ForwardInboxThreadEmailResponseSuccess: ForwardInboxThreadEmailResponseSuccessSchema,
    Inbox: InboxSchema,
    InboxAgent: InboxAgentSchema,
    InboxDraft: InboxDraftSchema,
    InboxDraftAttachment: InboxDraftAttachmentSchema,
    InboxDraftAttachmentInput: InboxDraftAttachmentInputSchema,
    InboxDraftListItem: InboxDraftListItemSchema,
    InboxLabel: InboxLabelSchema,
    InboxThread: InboxThreadSchema,
    InboxThreadEmail: InboxThreadEmailSchema,
    InboxThreadEmailAttachment: InboxThreadEmailAttachmentSchema,
    InboxThreadLabel: InboxThreadLabelSchema,
    InboxThreadLabelList: InboxThreadLabelListSchema,
    InboxThreadSearchResult: InboxThreadSearchResultSchema,
    InboxThreadSummary: InboxThreadSummarySchema,
    ListInboxDraftsResponseSuccess: ListInboxDraftsResponseSuccessSchema,
    ListInboxLabelsResponseSuccess: ListInboxLabelsResponseSuccessSchema,
    ListInboxThreadEmailsResponseSuccess: ListInboxThreadEmailsResponseSuccessSchema,
    ListInboxThreadsResponseSuccess: ListInboxThreadsResponseSuccessSchema,
    ListInboxesResponseSuccess: ListInboxesResponseSuccessSchema,
    RemoveInboxDraftResponseSuccess: RemoveInboxDraftResponseSuccessSchema,
    RemoveInboxLabelResponseSuccess: RemoveInboxLabelResponseSuccessSchema,
    RemoveInboxResponseSuccess: RemoveInboxResponseSuccessSchema,
    RemoveInboxThreadResponseSuccess: RemoveInboxThreadResponseSuccessSchema,
    ReplyInboxThreadEmailOptions: ReplyInboxThreadEmailOptionsSchema,
    ReplyInboxThreadEmailResponseSuccess: ReplyInboxThreadEmailResponseSuccessSchema,
    SearchInboxThreadsResponseSuccess: SearchInboxThreadsResponseSuccessSchema,
    SendInboxDraftOptions: SendInboxDraftOptionsSchema,
    SendInboxDraftResponseSuccess: SendInboxDraftResponseSuccessSchema,
    SetInboxThreadLabelsOptions: SetInboxThreadLabelsOptionsSchema,
    UpdateInboxAgentOptions: UpdateInboxAgentOptionsSchema,
    UpdateInboxAgentResponseSuccess: UpdateInboxAgentResponseSuccessSchema,
    UpdateInboxDraftOptions: UpdateInboxDraftOptionsSchema,
    UpdateInboxDraftResponseSuccess: UpdateInboxDraftResponseSuccessSchema,
    UpdateInboxLabelOptions: UpdateInboxLabelOptionsSchema,
    UpdateInboxLabelResponseSuccess: UpdateInboxLabelResponseSuccessSchema,
    UpdateInboxOptions: UpdateInboxOptionsSchema,
    UpdateInboxResponseSuccess: UpdateInboxResponseSuccessSchema,
    UpdateInboxThreadOptions: UpdateInboxThreadOptionsSchema,
  })
  .get('/inboxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboxesModel.inboxesListQuery,
    response: { 200: 'ListInboxesResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inboxes',
      description:
        'Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.',
      operationId: 'inboxes/list',
    },
  })
  .post('/inboxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateInboxOptions',
    response: { 201: 'CreateInboxResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Create an inbox',
      description:
        'Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.',
      operationId: 'inboxes/create',
    },
  })
  .get('/inboxes/:inbox_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesGetParams,
    response: { 200: 'Inbox' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox by ID or email address',
      operationId: 'inboxes/get',
    },
  })
  .delete('/inboxes/:inbox_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesRemoveParams,
    response: { 200: 'RemoveInboxResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox by ID or email address',
      description:
        'Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.',
      operationId: 'inboxes/remove',
    },
  })
  .patch('/inboxes/:inbox_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesUpdateParams,
    body: 'UpdateInboxOptions',
    response: { 200: 'UpdateInboxResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update an existing inbox by ID or email address',
      description:
        'Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.',
      operationId: 'inboxes/update',
    },
  })
  .get('/inboxes/:inbox_id/agent', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesGetAgentParams,
    response: { 200: 'InboxAgent' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve the agent settings for an inbox',
      description:
        'Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.',
      operationId: 'inboxes/get-agent',
    },
  })
  .patch('/inboxes/:inbox_id/agent', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesUpdateAgentParams,
    body: 'UpdateInboxAgentOptions',
    response: { 200: 'UpdateInboxAgentResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update the agent settings for an inbox',
      description:
        'Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.',
      operationId: 'inboxes/update-agent',
    },
  })
  .get('/inboxes/:inbox_id/labels', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesListLabelsParams,
    response: { 200: 'ListInboxLabelsResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox labels',
      description: 'Returns every label on the inbox, oldest first. The list is not paginated.',
      operationId: 'inboxes/list-labels',
    },
  })
  .post('/inboxes/:inbox_id/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesCreateLabelParams,
    body: 'CreateInboxLabelOptions',
    response: { 201: 'CreateInboxLabelResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Create a label on an inbox',
      description:
        'A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.',
      operationId: 'inboxes/create-label',
    },
  })
  .delete('/inboxes/:inbox_id/labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesRemoveLabelParams,
    response: { 200: 'RemoveInboxLabelResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox label',
      description: 'Deletes the label and removes it from every thread that carries it.',
      operationId: 'inboxes/remove-label',
    },
  })
  .patch('/inboxes/:inbox_id/labels/:label_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesUpdateLabelParams,
    body: 'UpdateInboxLabelOptions',
    response: { 200: 'UpdateInboxLabelResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update an existing inbox label',
      description:
        'Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.',
      operationId: 'inboxes/update-label',
    },
  })
  .get('/inboxes/:inbox_id/threads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesListThreadsParams,
    query: InboxesModel.inboxesListThreadsQuery,
    response: { 200: 'ListInboxThreadsResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox threads',
      description:
        'Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.',
      operationId: 'inboxes/list-threads',
    },
  })
  .get('/inboxes/:inbox_id/threads/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesSearchThreadsParams,
    query: InboxesModel.inboxesSearchThreadsQuery,
    response: { 200: 'SearchInboxThreadsResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Search the threads of an inbox',
      description:
        'Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.',
      operationId: 'inboxes/search-threads',
    },
  })
  .get('/inboxes/:inbox_id/threads/:thread_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesGetThreadParams,
    response: { 200: 'InboxThreadSummary' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox thread',
      description:
        'Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.',
      operationId: 'inboxes/get-thread',
    },
  })
  .delete('/inboxes/:inbox_id/threads/:thread_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesRemoveThreadParams,
    response: { 200: 'RemoveInboxThreadResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox thread',
      description:
        'Moves the thread to `trash` and schedules it for deletion in 30 days. This is reversible. To restore the thread, update its `folder` to `inbox`, `archive`, or `spam`, which also clears the deletion deadline.',
      operationId: 'inboxes/remove-thread',
    },
  })
  .patch('/inboxes/:inbox_id/threads/:thread_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesUpdateThreadParams,
    body: 'UpdateInboxThreadOptions',
    response: { 200: 'InboxThreadSummary' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update an existing inbox thread',
      description:
        'Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.',
      operationId: 'inboxes/update-thread',
    },
  })
  .put('/inboxes/:inbox_id/threads/:thread_id/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesSetThreadLabelsParams,
    body: 'SetInboxThreadLabelsOptions',
    response: { 200: 'InboxThreadLabelList' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Set the labels of an inbox thread',
      description:
        'Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
      operationId: 'inboxes/set-thread-labels',
    },
  })
  .post('/inboxes/:inbox_id/threads/:thread_id/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesAddThreadLabelsParams,
    body: 'AddInboxThreadLabelsOptions',
    response: { 200: 'InboxThreadLabelList' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Add labels to an inbox thread',
      description:
        'Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.',
      operationId: 'inboxes/add-thread-labels',
    },
  })
  .delete('/inboxes/:inbox_id/threads/:thread_id/labels/:label_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesRemoveThreadLabelParams,
    response: { 200: 'InboxThreadLabelList' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove a label from an inbox thread',
      description:
        'Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
      operationId: 'inboxes/remove-thread-label',
    },
  })
  .get('/inboxes/:inbox_id/threads/:thread_id/emails', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesListThreadEmailsParams,
    query: InboxesModel.inboxesListThreadEmailsQuery,
    response: { 200: 'ListInboxThreadEmailsResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a list of thread emails',
      description:
        'Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.',
      operationId: 'inboxes/list-thread-emails',
    },
  })
  .get('/inboxes/:inbox_id/threads/:thread_id/emails/:email_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesGetThreadEmailParams,
    response: { 200: 'InboxThreadEmail' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a single thread email',
      operationId: 'inboxes/get-thread-email',
    },
  })
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InboxesModel.inboxesReplyThreadEmailParams,
      headers: InboxesModel.inboxesReplyThreadEmailHeaders,
      body: 'ReplyInboxThreadEmailOptions',
      response: { 200: 'ReplyInboxThreadEmailResponseSuccess' },
      detail: {
        tags: ['Inboxes'],
        summary: 'Reply to a thread email',
        description:
          "Sends a reply from the inbox address right away, with no stored draft. The `to` recipients come from the message you reply to. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has no `Reply-To`. For a message the inbox sent, the reply goes to that message's `to` recipients. Set `reply_all` to also copy the other recipients of the message. The reply threads under the message through the `In-Reply-To` and `References` headers. When no recipient can be found for the reply, the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.",
        operationId: 'inboxes/reply-thread-email',
      },
    },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: InboxesModel.inboxesForwardThreadEmailParams,
      headers: InboxesModel.inboxesForwardThreadEmailHeaders,
      body: 'ForwardInboxThreadEmailOptions',
      response: { 200: 'ForwardInboxThreadEmailResponseSuccess' },
      detail: {
        tags: ['Inboxes'],
        summary: 'Forward a thread email',
        description:
          'Forwards a message from the inbox address right away, with no stored draft. The original message is quoted under a forwarded-message banner, below the optional `html` or `text` note. The attachments of the original message are sent with the forward, together with any `attachments` you add. The request returns a 422 when they exceed 25 MB of `content` in total. An original attachment that was sent from a URL (`path`) cannot be forwarded, and the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
        operationId: 'inboxes/forward-thread-email',
      },
    },
  )
  .get('/inboxes/:inbox_id/drafts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesListDraftsParams,
    query: InboxesModel.inboxesListDraftsQuery,
    response: { 200: 'ListInboxDraftsResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a list of drafts',
      description:
        'Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.',
      operationId: 'inboxes/list-drafts',
    },
  })
  .post('/inboxes/:inbox_id/drafts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesCreateDraftParams,
    headers: InboxesModel.inboxesCreateDraftHeaders,
    body: 'CreateInboxDraftOptions',
    response: { 200: 'CreateInboxDraftResponseSuccess', 201: 'CreateInboxDraftResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Create a draft',
      description:
        "Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. An unknown `thread_id`, or a `reply_to_email_id` that is not in that thread, returns a 404. That request ignores every other field, except `attachments`, which replaces the attachments of the existing draft when sent. A reply draft created without `subject` stores an empty subject. When it is sent, it takes the thread subject, prefixed with `Re:` when it does not already start with it.",
      operationId: 'inboxes/create-draft',
    },
  })
  .get('/inboxes/:inbox_id/drafts/:draft_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesGetDraftParams,
    response: { 200: 'InboxDraft' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Retrieve a single draft',
      operationId: 'inboxes/get-draft',
    },
  })
  .delete('/inboxes/:inbox_id/drafts/:draft_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesRemoveDraftParams,
    response: { 200: 'RemoveInboxDraftResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Remove an existing draft',
      description:
        'Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.',
      operationId: 'inboxes/remove-draft',
    },
  })
  .patch('/inboxes/:inbox_id/drafts/:draft_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesUpdateDraftParams,
    body: 'UpdateInboxDraftOptions',
    response: { 200: 'UpdateInboxDraftResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Update an existing draft',
      description:
        'Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.',
      operationId: 'inboxes/update-draft',
    },
  })
  .post('/inboxes/:inbox_id/drafts/:draft_id/send', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InboxesModel.inboxesSendDraftParams,
    headers: InboxesModel.inboxesSendDraftHeaders,
    body: 'SendInboxDraftOptions',
    response: { 200: 'SendInboxDraftResponseSuccess' },
    detail: {
      tags: ['Inboxes'],
      summary: 'Send a draft',
      description:
        'Sends the draft from the inbox address. A reply draft is sent in its thread. A draft without a thread starts a new thread. The draft must have at least one `to` recipient and `html` or `text`, or the request returns a 422. A standalone draft also needs a non-empty `subject`. A reply draft with an empty `subject` is sent with the thread subject, prefixed with `Re:` when it does not already start with it. A draft that was already sent returns a 409. The request body is optional and takes only `headers`. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
      operationId: 'inboxes/send-draft',
    },
  })
