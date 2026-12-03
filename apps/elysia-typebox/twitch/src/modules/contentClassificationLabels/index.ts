import { Elysia, t } from 'elysia'
import {
  ContentClassificationLabelSchema,
  GetContentClassificationLabelsResponseSchema,
} from '../../components/schemas'
import { ContentClassificationLabelsModel } from './model'

export const contentClassificationLabels = new Elysia()
  .model({
    ContentClassificationLabel: ContentClassificationLabelSchema,
    GetContentClassificationLabelsResponse: GetContentClassificationLabelsResponseSchema,
  })
  .get('/content_classification_labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ContentClassificationLabelsModel.getContentClassificationLabelsQuery,
    response: {
      200: 'GetContentClassificationLabelsResponse',
      400: t.Void(),
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['CCLs'],
      summary: 'Gets information about Twitch content classification labels.',
      description:
        'Gets information about Twitch content classification labels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-content-classification-labels',
      security: [{ twitch_auth: [] }],
    },
  })
