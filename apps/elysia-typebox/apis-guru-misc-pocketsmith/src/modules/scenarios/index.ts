import { Elysia } from 'elysia'
import { CategorySchema, ErrorSchema, EventSchema, ScenarioSchema } from '../../components/schemas'
import { ScenariosModel } from './model'

export const scenarios = new Elysia()
  .model({
    Category: CategorySchema,
    Error: ErrorSchema,
    Event: EventSchema,
    Scenario: ScenarioSchema,
  })
  .get('/scenarios/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScenariosModel.getScenariosByIdEventsParams,
    query: ScenariosModel.getScenariosByIdEventsQuery,
    response: { 200: ScenariosModel.getScenariosByIdEventsResponse200, 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'List events in scenario.',
      description: 'Lists events belonging to a scenario by their ID.',
      operationId: 'getScenariosByIdEvents',
    },
  })
  .post('/scenarios/:id/events', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScenariosModel.postScenariosByIdEventsParams,
    body: ScenariosModel.postScenariosByIdEventsBody,
    response: { 201: 'Event', 403: 'Error', 404: 'Error', 409: 'Error', 422: 'Error' },
    detail: {
      tags: ['Events'],
      summary: 'Create event in scenario',
      description: 'Creates an event in a scenario by its ID.',
      operationId: 'postScenariosByIdEvents',
    },
  })
