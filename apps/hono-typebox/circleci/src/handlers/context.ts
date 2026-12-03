import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ContextCreatedSchema } from '../components'

export const contextHandler = new Hono()
  .get(
    '/context',
    tbValidator(
      'query',
      Type.Object({
        'owner-id': Type.Optional(Type.String({ format: 'uuid' })),
        'owner-slug': Type.Optional(Type.String()),
        'owner-type': Type.Optional(
          Type.Union([Type.Literal('account'), Type.Literal('organization')]),
        ),
        'page-token': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/context', tbValidator('json', ContextCreatedSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/context/:context_id',
    tbValidator('param', Type.Object({ context_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id',
    tbValidator('param', Type.Object({ context_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/environment-variable',
    tbValidator('param', Type.Object({ context_id: Type.String({ format: 'uuid' }) })),
    tbValidator('query', Type.Object({ 'page-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    tbValidator(
      'param',
      Type.Object({ context_id: Type.String({ format: 'uuid' }), env_var_name: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          value: Type.String({
            description: 'The value of the environment variable',
            examples: ['some-secret-value'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    tbValidator(
      'param',
      Type.Object({ context_id: Type.String({ format: 'uuid' }), env_var_name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/restrictions',
    tbValidator('param', Type.Object({ context_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context/:context_id/restrictions',
    tbValidator('param', Type.Object({ context_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          restriction_type: Type.Optional(
            Type.Union(
              [Type.Literal('project'), Type.Literal('expression'), Type.Literal('group')],
              { description: 'Type of the restriction.' },
            ),
          ),
          restriction_value: Type.Optional(
            Type.String({
              description:
                'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    tbValidator(
      'param',
      Type.Object({ context_id: Type.String({ format: 'uuid' }), restriction_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
