import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { EditableTemplateSchema, StatusUpdateTemplateInputSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        total: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        query: Type.Optional(Type.String()),
        template_type: Type.Optional(Type.String({ default: 'status_update' })),
        sort_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('name:asc'),
              Type.Literal('name:desc'),
              Type.Literal('created_at'),
              Type.Literal('created_at:asc'),
              Type.Literal('created_at:desc'),
            ],
            { default: 'created_at:asc' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    tbValidator('json', Type.Object({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/templates/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/templates/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Object({ template: EditableTemplateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/templates/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/render',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', Type.Union([StatusUpdateTemplateInputSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/fields',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/vnd.pagerduty+json;version=2' })),
        'content-type': Type.Optional(
          Type.Literal('application/json', { default: 'application/json' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
