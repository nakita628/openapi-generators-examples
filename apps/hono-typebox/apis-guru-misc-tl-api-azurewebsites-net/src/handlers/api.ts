import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ArticleDTOSchema,
  GymArticleDetailsDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  PackageDTOSchema,
} from '../components'

export const apiHandler = new Hono()
  .put('/api/Article', tbValidator('json', ArticleDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/Article', tbValidator('json', ArticleDTOSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Article',
    tbValidator(
      'query',
      Type.Object({
        ArticleId: Type.Optional(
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
  .put(
    '/api/Article/ArticleGymDetails',
    tbValidator('json', Type.Array(GymArticleDetailsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GetAddons',
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        gymIds: Type.Optional(Type.Union([Type.String({ default: '-1' }), Type.Null()])),
        type: Type.Optional(Type.Union([Type.String({ default: 'all' }), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
  .get(
    '/api/Article/GymArticle/:articleId/:gymId',
    tbValidator(
      'param',
      Type.Object({
        articleId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        gymId: Codec(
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
    '/api/Article/MeasureUnit',
    tbValidator('json', Type.Array(MeasureUnitDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/MeasureUnits',
    tbValidator(
      'query',
      Type.Object({ type: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Article/RevenueAccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Article/Search',
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        gymId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.Union([Type.String({ default: 'all' }), Type.Null()])),
        orderBy: Type.Optional(Type.Union([Type.String({ default: '1' }), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        activeStatus: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
  .put(
    '/api/Article/UpdateStatus',
    tbValidator(
      'query',
      Type.Object({
        ArticleId: Type.Optional(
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
        status: Type.Optional(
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
        userName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/:articleID',
    tbValidator(
      'param',
      Type.Object({
        articleID: Codec(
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
  .post('/api/Auth/login', tbValidator('json', LoginDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Gym/:gymID',
    tbValidator(
      'param',
      Type.Object({
        gymID: Codec(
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
  .get('/api/Membership', (c) => { throw new Error('Not implemented') })
  .post('/api/Membership', tbValidator('json', MemberDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Package',
    tbValidator(
      'query',
      Type.Object({
        packageId: Type.Optional(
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
  .put('/api/Package', tbValidator('json', PackageDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/Package', tbValidator('json', PackageDTOSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Package',
    tbValidator(
      'query',
      Type.Object({
        PackageId: Type.Optional(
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
  .get(
    '/api/Package/Search',
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        gymId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(Type.Union([Type.String({ default: 'all' }), Type.Null()])),
        orderBy: Type.Optional(Type.Union([Type.String({ default: '1' }), Type.Null()])),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        activeStatus: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        categoryId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startpPrice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '0',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        endPrice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '9999999',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        requestSource: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
  .put(
    '/api/Package/UpdateStatus',
    tbValidator(
      'query',
      Type.Object({
        packageId: Type.Optional(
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
        status: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        userName: Type.Optional(Type.Union([Type.String({ default: 'system' }), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Status',
    tbValidator(
      'query',
      Type.Object({ messageId: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Test', (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/User/registerUser',
    tbValidator(
      'query',
      Type.Object({
        UserId: Type.Optional(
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
        AccountNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        GymNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ExternalEntityNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        IntroduceBy: Type.Optional(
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
        Guardian: Type.Optional(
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
        TypeId: Type.Optional(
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
  .put(
    '/api/User/updateuser',
    tbValidator(
      'query',
      Type.Object({
        UserId: Type.Optional(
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
        AccountNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        GymNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        ExternalEntityNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        Number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        IntroduceBy: Type.Optional(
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
        Guardian: Type.Optional(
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
        TypeId: Type.Optional(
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
