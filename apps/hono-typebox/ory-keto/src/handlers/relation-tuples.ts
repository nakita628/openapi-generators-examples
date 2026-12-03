import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchCheckPermissionBodySchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
} from '../components'

export const relationTuplesHandler = new Hono()
  .get(
    '/relation-tuples',
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        object: Type.Optional(Type.String()),
        relation: Type.Optional(Type.String()),
        subject_id: Type.Optional(Type.String()),
        'subject_set.namespace': Type.Optional(Type.String()),
        'subject_set.object': Type.Optional(Type.String()),
        'subject_set.relation': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/batch/check',
    tbValidator(
      'query',
      Type.Object({
        'max-depth': Type.Optional(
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
      }),
    ),
    tbValidator('json', BatchCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check',
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String()),
        object: Type.Optional(Type.String()),
        relation: Type.Optional(Type.String()),
        subject_id: Type.Optional(Type.String()),
        'subject_set.namespace': Type.Optional(Type.String()),
        'subject_set.object': Type.Optional(Type.String()),
        'subject_set.relation': Type.Optional(Type.String()),
        'max-depth': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check',
    tbValidator(
      'query',
      Type.Object({
        'max-depth': Type.Optional(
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
      }),
    ),
    tbValidator('json', PostCheckPermissionOrErrorBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/check/openapi',
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.Optional(Type.String()),
        object: Type.Optional(Type.String()),
        relation: Type.Optional(Type.String()),
        subject_id: Type.Optional(Type.String()),
        'subject_set.namespace': Type.Optional(Type.String()),
        'subject_set.object': Type.Optional(Type.String()),
        'subject_set.relation': Type.Optional(Type.String()),
        'max-depth': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/relation-tuples/check/openapi',
    tbValidator(
      'query',
      Type.Object({
        'max-depth': Type.Optional(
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
      }),
    ),
    tbValidator('json', PostCheckPermissionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation-tuples/expand',
    tbValidator(
      'query',
      Type.Object({
        namespace: Type.String(),
        object: Type.String(),
        relation: Type.String(),
        'max-depth': Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
