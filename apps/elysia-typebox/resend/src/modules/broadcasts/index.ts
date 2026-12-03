import { Elysia } from 'elysia'
import {
  CancelBroadcastResponseSuccessSchema,
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  DuplicateBroadcastResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  SendBroadcastOptionsSchema,
  SendBroadcastResponseSuccessSchema,
  UpdateBroadcastOptionsSchema,
  UpdateBroadcastResponseSuccessSchema,
} from '../../components/schemas'
import { BroadcastsModel } from './model'

export const broadcasts = new Elysia()
  .model({
    CancelBroadcastResponseSuccess: CancelBroadcastResponseSuccessSchema,
    CreateBroadcastOptions: CreateBroadcastOptionsSchema,
    CreateBroadcastResponseSuccess: CreateBroadcastResponseSuccessSchema,
    DuplicateBroadcastResponseSuccess: DuplicateBroadcastResponseSuccessSchema,
    GetBroadcastResponseSuccess: GetBroadcastResponseSuccessSchema,
    ListBroadcastClickedLinksResponseSuccess: ListBroadcastClickedLinksResponseSuccessSchema,
    ListBroadcastRecipientsResponseSuccess: ListBroadcastRecipientsResponseSuccessSchema,
    ListBroadcastsResponseSuccess: ListBroadcastsResponseSuccessSchema,
    RemoveBroadcastResponseSuccess: RemoveBroadcastResponseSuccessSchema,
    SendBroadcastOptions: SendBroadcastOptionsSchema,
    SendBroadcastResponseSuccess: SendBroadcastResponseSuccessSchema,
    UpdateBroadcastOptions: UpdateBroadcastOptionsSchema,
    UpdateBroadcastResponseSuccess: UpdateBroadcastResponseSuccessSchema,
  })
  .get('/broadcasts', ({ query }) => { throw new Error('Not implemented') }, {
    query: BroadcastsModel.broadcastsListQuery,
    response: { 200: 'ListBroadcastsResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Retrieve a list of broadcasts',
      operationId: 'broadcasts/list',
    },
  })
  .post('/broadcasts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateBroadcastOptions',
    response: { 201: 'CreateBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Create a broadcast',
      operationId: 'broadcasts/create',
    },
  })
  .get('/broadcasts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsGetParams,
    response: { 200: 'GetBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Retrieve a single broadcast',
      operationId: 'broadcasts/get',
    },
  })
  .delete('/broadcasts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsRemoveParams,
    response: { 200: 'RemoveBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Remove an existing broadcast that is in the draft status',
      operationId: 'broadcasts/remove',
    },
  })
  .patch('/broadcasts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsUpdateParams,
    body: 'UpdateBroadcastOptions',
    response: { 200: 'UpdateBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Update an existing broadcast',
      operationId: 'broadcasts/update',
    },
  })
  .post('/broadcasts/:id/send', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsSendParams,
    body: 'SendBroadcastOptions',
    response: { 200: 'SendBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Send or schedule a broadcast',
      operationId: 'broadcasts/send',
    },
  })
  .post('/broadcasts/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsCancelParams,
    response: { 200: 'CancelBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Cancel a broadcast',
      description:
        'Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.',
      operationId: 'broadcasts/cancel',
    },
  })
  .post('/broadcasts/:id/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsDuplicateParams,
    response: { 201: 'DuplicateBroadcastResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Duplicate a broadcast',
      description:
        'Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.',
      operationId: 'broadcasts/duplicate',
    },
  })
  .get('/broadcasts/:id/recipients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsRecipientsParams,
    query: BroadcastsModel.broadcastsRecipientsQuery,
    response: { 200: 'ListBroadcastRecipientsResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Retrieve broadcast recipients',
      description:
        'Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.',
      operationId: 'broadcasts/recipients',
    },
  })
  .get('/broadcasts/:id/clicked-links', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BroadcastsModel.broadcastsListClickedLinksParams,
    query: BroadcastsModel.broadcastsListClickedLinksQuery,
    response: { 200: 'ListBroadcastClickedLinksResponseSuccess' },
    detail: {
      tags: ['Broadcasts'],
      summary: "Retrieve a broadcast's clicked links",
      operationId: 'broadcasts/list-clicked-links',
    },
  })
