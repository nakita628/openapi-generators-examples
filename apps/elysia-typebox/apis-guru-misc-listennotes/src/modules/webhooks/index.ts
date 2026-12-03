import { Elysia, t } from 'elysia'
import {
  ImageFieldSchema,
  PodcastIdFieldSchema,
  PodcastLNUrlFieldSchema,
  PodcastMinimumRssSchema,
  PodcastNameFieldSchema,
  PublisherFieldSchema,
  RssFieldSchema,
  ThumbnailFieldSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ImageField: ImageFieldSchema,
    PodcastIdField: PodcastIdFieldSchema,
    PodcastLNUrlField: PodcastLNUrlFieldSchema,
    PodcastMinimumRss: PodcastMinimumRssSchema,
    PodcastNameField: PodcastNameFieldSchema,
    PublisherField: PublisherFieldSchema,
    RssField: RssFieldSchema,
    ThumbnailField: ThumbnailFieldSchema,
  })
  .post('/webhooks/podcastDeleted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PodcastMinimumRss',
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postWebhooksPodcastDeleted' },
  })
  .post('/webhooks/podcastsSubmitAccepted', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PodcastMinimumRss',
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postWebhooksPodcastsSubmitAccepted' },
  })
  .post('/webhooks/podcastsSubmitRejected', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.postWebhooksPodcastsSubmitRejectedBody,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postWebhooksPodcastsSubmitRejected' },
  })
