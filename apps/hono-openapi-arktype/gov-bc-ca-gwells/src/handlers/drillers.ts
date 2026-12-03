import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PersonListSchema, PersonNameSchema } from '../components'

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    describeRoute({
      description: 'Returns a list of all person records',
      operationId: 'drillers_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(PersonListSchema).array()) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator(
      'query',
      type({
        'search?': 'string',
        'ordering?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(type(PersonNameSchema).array()) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator('query', type({ 'search?': 'string' })),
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
                type({
                  'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
                  'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['drillers'],
    }),
    validator('param', type({ person_guid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
