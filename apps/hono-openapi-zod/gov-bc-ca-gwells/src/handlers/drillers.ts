import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PersonListSchema, PersonNameSchema } from '../components'

export const drillersHandler = new Hono()
  .get(
    '/drillers/',
    describeRoute({
      description: 'Returns a list of all person records',
      operationId: 'drillers_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PersonListSchema)) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(PersonNameSchema)) } },
          description: '',
        },
      },
      tags: ['drillers'],
    }),
    validator('query', z.object({ search: z.string().exactOptional() })),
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
                z.object({
                  private: z
                    .array(
                      z.object({
                        name: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  public: z
                    .array(
                      z.object({
                        name: z.string().exactOptional(),
                        url: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      tags: ['drillers'],
    }),
    validator('param', z.object({ person_guid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
