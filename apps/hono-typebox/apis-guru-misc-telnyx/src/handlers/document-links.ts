import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const documentLinksHandler = new Hono().get(
  '/document_links',
  tbValidator(
    'query',
    Type.Object({
      'page[number]': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'page[size]': Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 250,
            () => 'must be <= 250',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      'filter[document_id]': Type.Optional(
        Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
      'filter[linked_record_type]': Type.Optional(Type.String({ examples: ['porting_order'] })),
      'filter[linked_resource_id]': Type.Optional(
        Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
