import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PipelineVariableSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:username/pipelines_config/variables',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ username: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ username: z.string(), variable_uuid: z.string() })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', z.object({ username: z.string(), variable_uuid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
