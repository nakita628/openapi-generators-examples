import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PipelineVariableSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables/',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:username/pipelines_config/variables/',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ username: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ username: v.string(), variable_uuid: v.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', v.object({ username: v.string(), variable_uuid: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/search/code',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'query',
      v.object({
        search_query: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pagelen: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
