import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateAliasModelSchema } from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
        aliasName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
        aliasName: Type.String(),
      }),
    ),
    tbValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
        aliasName: Type.Optional(Type.String({ default: '@rnd' })),
      }),
    ),
    tbValidator('json', CreateAliasModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
        aliasName: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/all',
    tbValidator(
      'query',
      Type.Object({
        domainName: Type.Optional(Type.String({ default: 'short.fyi' })),
        continueFrom: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
