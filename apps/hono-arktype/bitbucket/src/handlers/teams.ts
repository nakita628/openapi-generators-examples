import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PipelineVariableSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:username/pipelines_config/variables',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
