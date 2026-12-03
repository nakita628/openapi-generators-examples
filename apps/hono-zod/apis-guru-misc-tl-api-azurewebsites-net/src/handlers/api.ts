import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ArticleDTOSchema,
  GymArticleDetailsDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  PackageDTOSchema,
} from '../components'

export const apiHandler = new Hono()
  .put('/api/Article', sValidator('json', ArticleDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/Article', sValidator('json', ArticleDTOSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Article',
    sValidator(
      'query',
      z.object({
        ArticleId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Article/ArticleGymDetails',
    sValidator('json', z.array(GymArticleDetailsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GetAddons',
    sValidator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymIds: z.string().nullable().default('-1').exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GymArticle/:articleId/:gymId',
    sValidator(
      'param',
      z.object({
        articleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        gymId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Article/MeasureUnit', sValidator('json', z.array(MeasureUnitDTOSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Article/MeasureUnits',
    sValidator('query', z.object({ type: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Article/RevenueAccounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Article/Search',
    sValidator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        activeStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Article/UpdateStatus',
    sValidator(
      'query',
      z.object({
        ArticleId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userName: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/:articleID',
    sValidator(
      'param',
      z.object({
        articleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/Auth/login', sValidator('json', LoginDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Gym/:gymID',
    sValidator(
      'param',
      z.object({
        gymID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Membership', (c) => { throw new Error('Not implemented') })
  .post('/api/Membership', sValidator('json', MemberDTOSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/Package',
    sValidator(
      'query',
      z.object({
        packageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/Package', sValidator('json', PackageDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/Package', sValidator('json', PackageDTOSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/Package',
    sValidator(
      'query',
      z.object({
        PackageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Package/Search',
    sValidator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        activeStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        startpPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        endPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(9999999)
          .exactOptional(),
        requestSource: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Package/UpdateStatus',
    sValidator(
      'query',
      z.object({
        packageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        userName: z.string().nullable().default('system').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Status',
    sValidator('query', z.object({ messageId: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/Test', (c) => { throw new Error('Not implemented') })
  .get('/api/User', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/User/registerUser',
    sValidator(
      'query',
      z.object({
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Guardian: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        TypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/User/updateuser',
    sValidator(
      'query',
      z.object({
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Guardian: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        TypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
