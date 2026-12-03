import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    dictionaries: v.pipe(
                      v.array(v.string()),
                      v.metadata({ examples: [['irregular-plurals', 'company-terms']] }),
                    ),
                  }),
                ),
              ),
            },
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
    validator('param', v.object({ dictionaryId: v.string() })),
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
          content: {
            'application/octet-stream': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      '{"word": "people", "root": "person"} {"word": "children", "root": "child"}\n',
                    ],
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('query', v.object({ id: v.string() })),
    validator(
      'json',
      v.pipe(
        v.string(),
        v.metadata({
          examples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
