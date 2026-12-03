import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BatchDataSchema, DataSchema, TemplateDefinitionNewSchema } from '../components'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post('/templates', tbValidator('json', TemplateDefinitionNewSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/output',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['My document'] })),
        format: Type.Optional(
          Type.Union(
            [Type.Literal('pdf'), Type.Literal('html'), Type.Literal('zip'), Type.Literal('xlsx')],
            { examples: ['pdf'], default: 'pdf' },
          ),
        ),
        output: Type.Optional(
          Type.Union([Type.Literal('base64'), Type.Literal('url'), Type.Literal('I')], {
            examples: ['base64'],
            default: 'base64',
          }),
        ),
      }),
    ),
    tbValidator('json', BatchDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/templateId',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/templates/templateId',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', TemplateDefinitionNewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/templateId',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/copy',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/editor',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        language: Type.Optional(
          Type.Union([
            Type.Literal('en'),
            Type.Literal('et'),
            Type.Literal('cs'),
            Type.Literal('sk'),
            Type.Literal('ru'),
          ]),
        ),
      }),
    ),
    tbValidator('json', Type.Object({}, { examples: [{ id: 12312, name: 'Sample Data' }] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/templateId/output',
    tbValidator(
      'query',
      Type.Object({
        templateId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        name: Type.Optional(Type.String({ examples: ['My document'] })),
        format: Type.Optional(
          Type.Union(
            [Type.Literal('pdf'), Type.Literal('html'), Type.Literal('zip'), Type.Literal('xlsx')],
            { examples: ['pdf'], default: 'pdf' },
          ),
        ),
        output: Type.Optional(
          Type.Union([Type.Literal('base64'), Type.Literal('url'), Type.Literal('I')], {
            examples: ['base64'],
            default: 'base64',
          }),
        ),
      }),
    ),
    tbValidator('json', DataSchema),
    (c) => { throw new Error('Not implemented') },
  )
