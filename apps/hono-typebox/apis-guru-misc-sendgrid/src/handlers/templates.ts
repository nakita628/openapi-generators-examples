import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TransactionalTemplateVersionCreateSchema } from '../components'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    tbValidator(
      'query',
      Type.Object({
        generations: Type.Optional(
          Type.Union(
            [Type.Literal('legacy'), Type.Literal('dynamic'), Type.Literal('legacy,dynamic')],
            { default: 'legacy' },
          ),
        ),
        page_size: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 200,
            () => 'must be <= 200',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        page_token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          generation: Type.Optional(
            Type.Union([Type.Literal('legacy'), Type.Literal('dynamic')], {
              description: 'Defines whether the template supports dynamic replacement.',
              default: 'legacy',
            }),
          ),
          name: Type.String({
            maxLength: 100,
            description: 'The name for the new transactional template.',
          }),
        },
        { examples: [{ generation: 'dynamic', name: 'example_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              maxLength: 100,
              description: 'The name for the new transactional template.',
            }),
          ),
        },
        { examples: [{ name: 'example_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id',
    tbValidator('param', Type.Object({ template_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ maxLength: 100, description: 'The name of the transactional template.' }),
          ),
        },
        { examples: [{ name: 'new_example_name' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions',
    tbValidator('param', Type.Object({ template_id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/:template_id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ format: 'uuid' }),
        version_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/templates/:template_id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ format: 'uuid' }),
        version_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/templates/:template_id/versions/:version_id',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ format: 'uuid' }),
        version_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator('json', TransactionalTemplateVersionCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/:template_id/versions/:version_id/activate',
    tbValidator(
      'param',
      Type.Object({
        template_id: Type.String({ format: 'uuid' }),
        version_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
