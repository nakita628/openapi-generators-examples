import { Elysia } from 'elysia'
import {
  CitySchema,
  CityNoDescriptionSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  StateSchema,
  SuggestionsSchema,
  UsAutoIdSchema,
  UsAutocompletionsSchema,
  UsAutocompletionsWritableSchema,
  ZipCodeSchema,
} from '../../components/schemas'
import { UsAutocompletionsModel } from './model'

export const usAutocompletions = new Elysia()
  .model({
    City: CitySchema,
    CityNoDescription: CityNoDescriptionSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    State: StateSchema,
    Suggestions: SuggestionsSchema,
    UsAutoId: UsAutoIdSchema,
    UsAutocompletions: UsAutocompletionsSchema,
    UsAutocompletionsWritable: UsAutocompletionsWritableSchema,
    ZipCode: ZipCodeSchema,
  })
  .post('/us_autocompletions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UsAutocompletionsModel.autocompletionQuery,
    body: 'UsAutocompletionsWritable',
    response: { 200: 'UsAutocompletions', default: 'Error' },
    detail: {
      tags: ['US Autocompletions'],
      summary: 'Autocomplete',
      description:
        "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
      operationId: 'autocompletion',
    },
  })
