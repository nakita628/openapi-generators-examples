import { Elysia } from 'elysia'
import {
  GoogleSearchIdeahubV1alphaAvailableLocaleSchema,
  GoogleSearchIdeahubV1alphaIdeaSchema,
  GoogleSearchIdeahubV1alphaIdeaActivitySchema,
  GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
  GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
  GoogleSearchIdeahubV1alphaTopicSchema,
  GoogleSearchIdeahubV1alphaTopicStateSchema,
} from '../../components/schemas'
import { V1alphaModel } from './model'

export const v1alpha = new Elysia()
  .model({
    GoogleSearchIdeahubV1alphaAvailableLocale: GoogleSearchIdeahubV1alphaAvailableLocaleSchema,
    GoogleSearchIdeahubV1alphaIdea: GoogleSearchIdeahubV1alphaIdeaSchema,
    GoogleSearchIdeahubV1alphaIdeaActivity: GoogleSearchIdeahubV1alphaIdeaActivitySchema,
    GoogleSearchIdeahubV1alphaListAvailableLocalesResponse:
      GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
    GoogleSearchIdeahubV1alphaListIdeasResponse: GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
    GoogleSearchIdeahubV1alphaTopic: GoogleSearchIdeahubV1alphaTopicSchema,
    GoogleSearchIdeahubV1alphaTopicState: GoogleSearchIdeahubV1alphaTopicStateSchema,
  })
  .get('/v1alpha/ideas', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1alphaModel.ideahubIdeasListQuery,
    response: { 200: 'GoogleSearchIdeahubV1alphaListIdeasResponse' },
    detail: {
      tags: ['ideas'],
      description: 'List ideas for a given Creator and filter and sort options.',
      operationId: 'ideahub.ideas.list',
    },
  })
  .patch('/v1alpha/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.ideahubPlatformsPropertiesTopicStatesPatchParams,
    query: V1alphaModel.ideahubPlatformsPropertiesTopicStatesPatchQuery,
    body: 'GoogleSearchIdeahubV1alphaTopicState',
    response: { 200: 'GoogleSearchIdeahubV1alphaTopicState' },
    detail: {
      tags: ['platforms'],
      description: 'Update a topic state resource.',
      operationId: 'ideahub.platforms.properties.topicStates.patch',
    },
  })
  .post('/v1alpha/:parent/ideaActivities', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.ideahubPlatformsPropertiesIdeaActivitiesCreateParams,
    query: V1alphaModel.ideahubPlatformsPropertiesIdeaActivitiesCreateQuery,
    body: 'GoogleSearchIdeahubV1alphaIdeaActivity',
    response: { 200: 'GoogleSearchIdeahubV1alphaIdeaActivity' },
    detail: {
      tags: ['platforms'],
      description: 'Creates an idea activity entry.',
      operationId: 'ideahub.platforms.properties.ideaActivities.create',
    },
  })
  .get('/v1alpha/:parent/ideas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.ideahubPlatformsPropertiesIdeasListParams,
    query: V1alphaModel.ideahubPlatformsPropertiesIdeasListQuery,
    response: { 200: 'GoogleSearchIdeahubV1alphaListIdeasResponse' },
    detail: {
      tags: ['platforms'],
      description: 'List ideas for a given Creator and filter and sort options.',
      operationId: 'ideahub.platforms.properties.ideas.list',
    },
  })
  .get('/v1alpha/:parent/locales', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1alphaModel.ideahubPlatformsPropertiesLocalesListParams,
    query: V1alphaModel.ideahubPlatformsPropertiesLocalesListQuery,
    response: { 200: 'GoogleSearchIdeahubV1alphaListAvailableLocalesResponse' },
    detail: {
      tags: ['platforms'],
      description: 'Returns which locales ideas are available in for a given Creator.',
      operationId: 'ideahub.platforms.properties.locales.list',
    },
  })
