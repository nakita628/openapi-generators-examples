import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PersonListSchema, PersonNameSchema } from '../components'

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    describeRoute({
      description: 'Returns a list of all person records',
      operationId: 'drillers_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PersonListSchema)) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          ordering: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/drillers/names/',
    describeRoute({
      description: 'Search for a person in the Register',
      operationId: 'drillers_names_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(PersonNameSchema)) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/drillers/:person_guid/files/',
    describeRoute({
      description: 'list files found for the aquifer identified in the uri',
      operationId: 'drillers_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    private: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
                    public: v.array(v.partial(v.object({ name: v.string(), url: v.string() }))),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['drillers'],
    }),
    validator('param', v.object({ person_guid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
