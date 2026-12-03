import { Elysia } from 'elysia'
import {
  Error400Schema,
  Error401Schema,
  Error500Schema,
  VillagerSchema,
} from '../../components/schemas'
import { VillagersModel } from './model'

export const villagers = new Elysia()
  .model({
    Error400: Error400Schema,
    Error401: Error401Schema,
    Error500: Error500Schema,
    Villager: VillagerSchema,
  })
  .get('/villagers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VillagersModel.getVillagersQuery,
    headers: VillagersModel.getVillagersHeaders,
    response: {
      200: VillagersModel.getVillagersResponse200,
      400: 'Error400',
      401: 'Error401',
      500: 'Error500',
    },
    detail: {
      tags: [],
      summary: 'Villagers',
      description:
        'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
      operationId: 'getVillagers',
    },
  })
