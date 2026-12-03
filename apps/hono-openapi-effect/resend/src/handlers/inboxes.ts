import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  InboxSchema,
  CreateInboxOptionsSchema,
  CreateInboxResponseSuccessSchema,
  ListInboxesResponseSuccessSchema,
  UpdateInboxOptionsSchema,
  UpdateInboxResponseSuccessSchema,
  RemoveInboxResponseSuccessSchema,
  InboxAgentSchema,
  UpdateInboxAgentOptionsSchema,
  UpdateInboxAgentResponseSuccessSchema,
  ListInboxLabelsResponseSuccessSchema,
  CreateInboxLabelOptionsSchema,
  CreateInboxLabelResponseSuccessSchema,
  UpdateInboxLabelOptionsSchema,
  UpdateInboxLabelResponseSuccessSchema,
  RemoveInboxLabelResponseSuccessSchema,
  InboxThreadSummarySchema,
  ListInboxThreadsResponseSuccessSchema,
  SearchInboxThreadsResponseSuccessSchema,
  UpdateInboxThreadOptionsSchema,
  AddInboxThreadLabelsOptionsSchema,
  SetInboxThreadLabelsOptionsSchema,
  InboxThreadLabelListSchema,
  RemoveInboxThreadResponseSuccessSchema,
  InboxThreadEmailSchema,
  ListInboxThreadEmailsResponseSuccessSchema,
  ReplyInboxThreadEmailOptionsSchema,
  ReplyInboxThreadEmailResponseSuccessSchema,
  ForwardInboxThreadEmailOptionsSchema,
  ForwardInboxThreadEmailResponseSuccessSchema,
  InboxDraftSchema,
  ListInboxDraftsResponseSuccessSchema,
  CreateInboxDraftOptionsSchema,
  CreateInboxDraftResponseSuccessSchema,
  UpdateInboxDraftOptionsSchema,
  UpdateInboxDraftResponseSuccessSchema,
  RemoveInboxDraftResponseSuccessSchema,
  SendInboxDraftOptionsSchema,
  SendInboxDraftResponseSuccessSchema,
} from '../components'

export const inboxesHandler = new Hono()
  .get(
    '/inboxes',
    describeRoute({
      operationId: 'inboxes/list',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inboxes',
      description:
        'Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInboxesResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes',
    describeRoute({
      operationId: 'inboxes/create',
      tags: ['Inboxes'],
      summary: 'Create an inbox',
      description:
        'Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateInboxResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateInboxOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id',
    describeRoute({
      operationId: 'inboxes/get',
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox by ID or email address',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InboxSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id',
    describeRoute({
      operationId: 'inboxes/remove',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox by ID or email address',
      description:
        'Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveInboxResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id',
    describeRoute({
      operationId: 'inboxes/update',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox by ID or email address',
      description:
        'Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInboxResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateInboxOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/agent',
    describeRoute({
      operationId: 'inboxes/get-agent',
      tags: ['Inboxes'],
      summary: 'Retrieve the agent settings for an inbox',
      description:
        'Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InboxAgentSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/agent',
    describeRoute({
      operationId: 'inboxes/update-agent',
      tags: ['Inboxes'],
      summary: 'Update the agent settings for an inbox',
      description:
        'Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInboxAgentResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateInboxAgentOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/labels',
    describeRoute({
      operationId: 'inboxes/list-labels',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox labels',
      description: 'Returns every label on the inbox, oldest first. The list is not paginated.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInboxLabelsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/labels',
    describeRoute({
      operationId: 'inboxes/create-label',
      tags: ['Inboxes'],
      summary: 'Create a label on an inbox',
      description:
        'A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateInboxLabelResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateInboxLabelOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/labels/:label_id',
    describeRoute({
      operationId: 'inboxes/remove-label',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox label',
      description: 'Deletes the label and removes it from every thread that carries it.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveInboxLabelResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, label_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/labels/:label_id',
    describeRoute({
      operationId: 'inboxes/update-label',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox label',
      description:
        'Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInboxLabelResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, label_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateInboxLabelOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads',
    describeRoute({
      operationId: 'inboxes/list-threads',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of inbox threads',
      description:
        'Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInboxThreadsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
              ),
            ),
          ),
          labels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
              ),
            ),
          ),
          read: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/search',
    describeRoute({
      operationId: 'inboxes/search-threads',
      tags: ['Inboxes'],
      summary: 'Search the threads of an inbox',
      description:
        'Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchInboxThreadsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          from: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          to: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          cc: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          bcc: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
            ),
          ),
          has_attachment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          folders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['inbox', 'archive', 'spam', 'sent', 'trash'])),
              ),
            ),
          ),
          labels: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isMaxLength(50)),
              ),
            ),
          ),
          read: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id',
    describeRoute({
      operationId: 'inboxes/get-thread',
      tags: ['Inboxes'],
      summary: 'Retrieve a single inbox thread',
      description:
        'Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadSummarySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id',
    describeRoute({
      operationId: 'inboxes/remove-thread',
      tags: ['Inboxes'],
      summary: 'Remove an existing inbox thread',
      description:
        'Moves the thread to `trash` and schedules it for deletion in 30 days. This is reversible. To restore the thread, update its `folder` to `inbox`, `archive`, or `spam`, which also clears the deletion deadline.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveInboxThreadResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/threads/:thread_id',
    describeRoute({
      operationId: 'inboxes/update-thread',
      tags: ['Inboxes'],
      summary: 'Update an existing inbox thread',
      description:
        'Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadSummarySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateInboxThreadOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    describeRoute({
      operationId: 'inboxes/set-thread-labels',
      tags: ['Inboxes'],
      summary: 'Set the labels of an inbox thread',
      description:
        'Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadLabelListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetInboxThreadLabelsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/labels',
    describeRoute({
      operationId: 'inboxes/add-thread-labels',
      tags: ['Inboxes'],
      summary: 'Add labels to an inbox thread',
      description:
        'Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadLabelListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddInboxThreadLabelsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/threads/:thread_id/labels/:label_id',
    describeRoute({
      operationId: 'inboxes/remove-thread-label',
      tags: ['Inboxes'],
      summary: 'Remove a label from an inbox thread',
      description:
        'Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadLabelListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          label_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails',
    describeRoute({
      operationId: 'inboxes/list-thread-emails',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of thread emails',
      description:
        'Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListInboxThreadEmailsResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, thread_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id',
    describeRoute({
      operationId: 'inboxes/get-thread-email',
      tags: ['Inboxes'],
      summary: 'Retrieve a single thread email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboxThreadEmailSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/reply',
    describeRoute({
      operationId: 'inboxes/reply-thread-email',
      tags: ['Inboxes'],
      summary: 'Reply to a thread email',
      description:
        "Sends a reply from the inbox address right away, with no stored draft. The `to` recipients come from the message you reply to. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has no `Reply-To`. For a message the inbox sent, the reply goes to that message's `to` recipients. Set `reply_all` to also copy the other recipients of the message. The reply threads under the message through the `In-Reply-To` and `References` headers. When no recipient can be found for the reply, the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ReplyInboxThreadEmailResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplyInboxThreadEmailOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/threads/:thread_id/emails/:email_id/forward',
    describeRoute({
      operationId: 'inboxes/forward-thread-email',
      tags: ['Inboxes'],
      summary: 'Forward a thread email',
      description:
        'Forwards a message from the inbox address right away, with no stored draft. The original message is quoted under a forwarded-message banner, below the optional `html` or `text` note. The attachments of the original message are sent with the forward, together with any `attachments` you add. The request returns a 422 when they exceed 25 MB of `content` in total. An original attachment that was sent from a URL (`path`) cannot be forwarded, and the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ForwardInboxThreadEmailResponseSuccessSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.String,
          thread_id: Schema.String.check(Schema.isUUID()),
          email_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ForwardInboxThreadEmailOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts',
    describeRoute({
      operationId: 'inboxes/list-drafts',
      tags: ['Inboxes'],
      summary: 'Retrieve a list of drafts',
      description:
        'Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListInboxDraftsResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts',
    describeRoute({
      operationId: 'inboxes/create-draft',
      tags: ['Inboxes'],
      summary: 'Create a draft',
      description:
        "Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. An unknown `thread_id`, or a `reply_to_email_id` that is not in that thread, returns a 404. That request ignores every other field, except `attachments`, which replaces the attachments of the existing draft when sent. A reply draft created without `subject` stores an empty subject. When it is sent, it takes the thread subject, prefixed with `Re:` when it does not already start with it.",
      responses: {
        '200': {
          description:
            'The reply draft for this email already exists. The response holds the ID of the existing draft, and the request fields other than `attachments` are not applied.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateInboxDraftResponseSuccessSchema)),
            },
          },
        },
        '201': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateInboxDraftResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateInboxDraftOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inboxes/:inbox_id/drafts/:draft_id',
    describeRoute({
      operationId: 'inboxes/get-draft',
      tags: ['Inboxes'],
      summary: 'Retrieve a single draft',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InboxDraftSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/inboxes/:inbox_id/drafts/:draft_id',
    describeRoute({
      operationId: 'inboxes/remove-draft',
      tags: ['Inboxes'],
      summary: 'Remove an existing draft',
      description:
        'Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RemoveInboxDraftResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/inboxes/:inbox_id/drafts/:draft_id',
    describeRoute({
      operationId: 'inboxes/update-draft',
      tags: ['Inboxes'],
      summary: 'Update an existing draft',
      description:
        'Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateInboxDraftResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateInboxDraftOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inboxes/:inbox_id/drafts/:draft_id/send',
    describeRoute({
      operationId: 'inboxes/send-draft',
      tags: ['Inboxes'],
      summary: 'Send a draft',
      description:
        'Sends the draft from the inbox address. A reply draft is sent in its thread. A draft without a thread starts a new thread. The draft must have at least one `to` recipient and `html` or `text`, or the request returns a 422. A standalone draft also needs a non-empty `subject`. A reply draft with an empty `subject` is sent with the thread subject, prefixed with `Re:` when it does not already start with it. A draft that was already sent returns a 409. The request body is optional and takes only `headers`. The whole email, encoded, can be at most 40 MB, or the request returns a 422.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendInboxDraftResponseSuccessSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_id: Schema.String, draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendInboxDraftOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
