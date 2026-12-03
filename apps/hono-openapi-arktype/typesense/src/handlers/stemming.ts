import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiResponseSchema, StemmingDictionarySchema } from '../components'

export const stemmingHandler = new Hono()
  .get(
    '/stemming/dictionaries',
    describeRoute({
      tags: ['stemming'],
      summary: 'List all stemming dictionaries',
      description: 'Retrieve a list of all available stemming dictionaries.',
      operationId: 'listStemmingDictionaries',
      responses: {
        '200': {
          description: 'List of all dictionaries',
          content: {
            'application/json': { schema: resolver(type({ 'dictionaries?': 'string[]' })) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stemming/dictionaries/:dictionaryId',
    describeRoute({
      tags: ['stemming'],
      summary: 'Retrieve a stemming dictionary',
      description: 'Fetch details of a specific stemming dictionary.',
      operationId: 'getStemmingDictionary',
      responses: {
        '200': {
          description: 'Stemming dictionary details',
          content: { 'application/json': { schema: resolver(StemmingDictionarySchema) } },
        },
        '404': {
          description: 'Dictionary not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', type({ dictionaryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stemming/dictionaries/import',
    describeRoute({
      tags: ['stemming'],
      summary: 'Import a stemming dictionary',
      description:
        'Upload a JSONL file containing word mappings to create or update a stemming dictionary.',
      operationId: 'importStemmingDictionary',
      responses: {
        '200': {
          description: 'Dictionary successfully imported',
          content: { 'application/octet-stream': { schema: resolver(type('string')) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('query', type({ id: 'string' })),
    validator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
