import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountCreateSchema,
  AccountGroupRolesCreateSchema,
  AccountUpdateSchema,
  ArticleCreateSchema,
  ArticleEmbargoUpdaterSchema,
  ArticleProjectCreateSchema,
  ArticleUpdateSchema,
  ArticlesCreatorSchema,
  AuthorsCreatorSchema,
  CategoriesCreatorSchema,
  CollectionCreateSchema,
  CollectionPrivateLinkCreatorSchema,
  CollectionUpdateSchema,
  ConfidentialityCreatorSchema,
  CurationCommentCreateSchema,
  FileCreatorSchema,
  FileIdSchema,
  FundingSearchSchema,
  InstitutionAccountsSearchSchema,
  PrivateArticleSearchSchema,
  PrivateAuthorsSearchSchema,
  PrivateCollectionSearchSchema,
  PrivateLinkCreatorSchema,
  ProjectCollaboratorInviteSchema,
  ProjectCreateSchema,
  ProjectNoteCreateSchema,
  ProjectUpdateSchema,
  ProjectsSearchSchema,
  ResourceSchema,
} from '../components'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/articles',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/articles', sValidator('json', ArticleCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/articles/export',
    sValidator('query', z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/articles/export', (c) => { throw new Error('Not implemented') })
  .post('/account/articles/search', sValidator('json', PrivateArticleSearchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/articles/:article_id',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ArticleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/authors',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/authors',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AuthorsCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/authors',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AuthorsCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/authors/:author_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/categories',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/categories',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CategoriesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/categories',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CategoriesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/categories/:category_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/confidentiality',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/confidentiality',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ConfidentialityCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/confidentiality',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/embargo',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/embargo',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ArticleEmbargoUpdaterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/embargo',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/files',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/files',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', FileCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/private_links',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/private_links',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', PrivateLinkCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/private_links/:link_id',
    sValidator(
      'param',
      z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
    sValidator('json', PrivateLinkCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/private_links/:link_id',
    sValidator(
      'param',
      z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/publish',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/reserve_doi',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/reserve_handle',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/resource',
    sValidator('param', z.object({ article_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('json', ArticleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/update_thumb',
    sValidator(
      'param',
      z.object({
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('json', FileIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/authors/search', sValidator('json', PrivateAuthorsSearchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/authors/:author_id',
    sValidator('param', z.object({ author_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/collections',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/collections', sValidator('json', CollectionCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/collections/search', sValidator('json', PrivateCollectionSearchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CollectionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections/:collection_id/articles',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/articles',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ArticlesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/articles',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ArticlesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/articles/:article_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections/:collection_id/authors',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/authors',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AuthorsCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/authors',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AuthorsCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/authors/:author_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        author_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections/:collection_id/categories',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/categories',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CategoriesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/categories',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CategoriesCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/categories/:category_id',
    sValidator(
      'param',
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        category_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections/:collection_id/private_links',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/private_links',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CollectionPrivateLinkCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/private_links/:link_id',
    sValidator(
      'param',
      z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
    sValidator('json', CollectionPrivateLinkCreatorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/private_links/:link_id',
    sValidator(
      'param',
      z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)), link_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/publish',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/reserve_doi',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/reserve_handle',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/resource',
    sValidator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/funding/search', sValidator('json', FundingSearchSchema), (c) => { throw new Error('Not implemented') })
  .get('/account/institution', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/institution/accounts',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        is_active: z.coerce.bigint().pipe(z.int64().min(0n).max(1n)).exactOptional(),
        institution_user_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        id_lte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        id_gte: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/institution/accounts', sValidator('json', AccountCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/institution/accounts/search',
    sValidator('json', InstitutionAccountsSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/institution/accounts/:account_id',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AccountUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/articles',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        status: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        item_type: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/custom_fields',
    sValidator('query', z.object({ group_id: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/custom_fields/:custom_field_id/items/upload',
    sValidator('param', z.object({ custom_field_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'form',
      z.object({
        external_file: z.file().meta({ description: 'CSV file to be uploaded' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/institution/embargo_options', (c) => { throw new Error('Not implemented') })
  .get('/account/institution/groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/institution/groups/:group_id/embargo_options',
    sValidator('param', z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/review/:curation_id',
    sValidator('param', z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/review/:curation_id/comments',
    sValidator('param', z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/review/:curation_id/comments',
    sValidator('param', z.object({ curation_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', CurationCommentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/reviews',
    sValidator(
      'query',
      z.object({
        group_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        article_id: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        status: z.enum(['pending', 'approved', 'rejected', 'closed']).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/institution/roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/institution/roles/:account_id',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/roles/:account_id',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', AccountGroupRolesCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/institution/roles/:account_id/:group_id/:role_id',
    sValidator(
      'param',
      z.object({
        account_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        group_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        role_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/users/:account_id',
    sValidator('param', z.object({ account_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/account/licenses', (c) => { throw new Error('Not implemented') })
  .get(
    '/account/projects',
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        storage: z.enum(['group', 'individual']).exactOptional(),
        roles: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/projects', sValidator('json', ProjectCreateSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/projects/search', sValidator('json', ProjectsSearchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/account/projects/:project_id',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/projects/:project_id',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ProjectUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/articles',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/articles',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    sValidator('json', ArticleProjectCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/articles/:article_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/articles/:article_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/articles/:article_id/files',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/articles/:article_id/files/:file_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        article_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        file_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/collaborators',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/collaborators',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ProjectCollaboratorInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/collaborators/:user_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        user_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/leave',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/notes',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/notes',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    sValidator('json', ProjectNoteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/notes/:note_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/projects/:project_id/notes/:note_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    sValidator('json', ProjectNoteCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/notes/:note_id',
    sValidator(
      'param',
      z.object({
        project_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        note_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/publish',
    sValidator('param', z.object({ project_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
