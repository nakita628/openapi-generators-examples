import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dictionaries: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['irregular-plurals', 'company-terms']],
                      }),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StemmingDictionarySchema)),
            },
          },
        },
        '404': {
          description: 'Dictionary not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dictionaryId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            '{"word": "people", "root": "person"}\n{"word": "children", "root": "child"}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
