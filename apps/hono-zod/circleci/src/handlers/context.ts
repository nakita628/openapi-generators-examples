import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ContextCreatedSchema } from '../components'

export const contextHandler = new Hono()
  .get(
    '/context',
    sValidator(
      'query',
      z.object({
        'owner-id': z.uuid().exactOptional(),
        'owner-slug': z.string().exactOptional(),
        'owner-type': z.enum(['account', 'organization']).exactOptional(),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/context', sValidator('json', ContextCreatedSchema), (c) => { throw new Error('Not implemented') })
  .get('/context/:context_id', sValidator('param', z.object({ context_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/context/:context_id',
    sValidator('param', z.object({ context_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/environment-variable',
    sValidator('param', z.object({ context_id: z.uuid() })),
    sValidator('query', z.object({ 'page-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator('param', z.object({ context_id: z.uuid(), env_var_name: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        value: z
          .string()
          .meta({
            description: 'The value of the environment variable',
            examples: ['some-secret-value'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator('param', z.object({ context_id: z.uuid(), env_var_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/restrictions',
    sValidator('param', z.object({ context_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context/:context_id/restrictions',
    sValidator('param', z.object({ context_id: z.uuid() })),
    sValidator(
      'json',
      z.strictObject({
        restriction_type: z
          .enum(['project', 'expression', 'group'])
          .meta({ description: 'Type of the restriction.' })
          .exactOptional(),
        restriction_value: z
          .string()
          .meta({
            description:
              'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    sValidator('param', z.object({ context_id: z.uuid(), restriction_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
