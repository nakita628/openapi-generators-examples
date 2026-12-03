import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAddonPvtGiftlistGetListIdQueryKey(
  params: Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
) {
  return ['api', '/api/addon/pvt/giftlist/get/{listId}', params] as const
}

export function getApiAddonPvtGiftlistGetListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
  options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAddonPvtGiftlistGetListIdQueryKey>
  >({
    queryKey: getApiAddonPvtGiftlistGetListIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.addon.pvt.giftlist
        .get(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAddonPvtGiftlistGetListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.addon.pvt.giftlist.get>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAddonPvtGiftlistGetListIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiAddonPvtGiftlistGetListIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiAddonPvtReviewGetProductRateProductIdQueryKey(
  params: Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
) {
  return ['api', '/api/addon/pvt/review/GetProductRate/{productId}', params] as const
}

export function getApiAddonPvtReviewGetProductRateProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
  options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAddonPvtReviewGetProductRateProductIdQueryKey>
  >({
    queryKey: getApiAddonPvtReviewGetProductRateProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.addon.pvt.review
        .GetProductRate(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAddonPvtReviewGetProductRateProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAddonPvtReviewGetProductRateProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiAddonPvtReviewGetProductRateProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtAttachmentMutationKey() {
  return ['api', '/api/catalog/pvt/attachment', 'POST'] as const
}

export function getPostApiCatalogPvtAttachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.attachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.attachment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtAttachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.attachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.attachment.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtAttachmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtAttachmentAttachmentidQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
) {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', params] as const
}

export function getApiCatalogPvtAttachmentAttachmentidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtAttachmentAttachmentidQueryKey>
  >({
    queryKey: getApiCatalogPvtAttachmentAttachmentidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .attachment(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtAttachmentAttachmentid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtAttachmentAttachmentidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtAttachmentAttachmentidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtAttachmentAttachmentidMutationKey() {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', 'PUT'] as const
}

export function getPutApiCatalogPvtAttachmentAttachmentidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.attachment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtAttachmentAttachmentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.attachment(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtAttachmentAttachmentidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtAttachmentAttachmentidMutationKey() {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtAttachmentAttachmentidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.attachment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtAttachmentAttachmentidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.attachment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtAttachmentAttachmentidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtAttachmentsQueryKey() {
  return ['api', '/api/catalog/pvt/attachments'] as const
}

export function getApiCatalogPvtAttachmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtAttachmentsQueryKey>
  >({
    queryKey: getApiCatalogPvtAttachmentsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.attachments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtAttachments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtAttachmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiCatalogPvtAttachmentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiCatalogPvtBrandMutationKey() {
  return ['api', '/api/catalog/pvt/brand', 'POST'] as const
}

export function getPostApiCatalogPvtBrandMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.brand.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.brand.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtBrandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.brand.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtBrand<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.brand.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.brand.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtBrandMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtBrandBrandIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
) {
  return ['api', '/api/catalog/pvt/brand/{brandId}', params] as const
}

export function getApiCatalogPvtBrandBrandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtBrandBrandIdQueryKey>
  >({
    queryKey: getApiCatalogPvtBrandBrandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .brand(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtBrandBrandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.brand>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtBrandBrandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtBrandBrandIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtBrandBrandIdMutationKey() {
  return ['api', '/api/catalog/pvt/brand/{brandId}', 'PUT'] as const
}

export function getPutApiCatalogPvtBrandBrandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.brand>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtBrandBrandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.brand(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtBrandBrandIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtBrandBrandIdMutationKey() {
  return ['api', '/api/catalog/pvt/brand/{brandId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtBrandBrandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.brand>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtBrandBrandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.brand(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtBrandBrandIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCategoryMutationKey() {
  return ['api', '/api/catalog/pvt/category', 'POST'] as const
}

export function getPostApiCatalogPvtCategoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.category.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.category.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.category.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCategory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.category.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.category.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtCategoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtCategoryCategoryIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
) {
  return ['api', '/api/catalog/pvt/category/{categoryId}', params] as const
}

export function getApiCatalogPvtCategoryCategoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCategoryCategoryIdQueryKey>
  >({
    queryKey: getApiCatalogPvtCategoryCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .category(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCategoryCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.category>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCategoryCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCategoryCategoryIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtCategoryCategoryIdMutationKey() {
  return ['api', '/api/catalog/pvt/category/{categoryId}', 'PUT'] as const
}

export function getPutApiCatalogPvtCategoryCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.category>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtCategoryCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.category(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtCategoryCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.category>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtCategoryCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCollectionMutationKey() {
  return ['api', '/api/catalog/pvt/collection', 'POST'] as const
}

export function getPostApiCatalogPvtCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.collection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtCollectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCollectionIndexMutationKey() {
  return ['api', '/api/catalog/pvt/collection/', 'POST'] as const
}

export function getPostApiCatalogPvtCollectionIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtCollectionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.collection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCollectionIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.collection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.collection.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtCollectionIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtCollectionInactiveQueryKey() {
  return ['api', '/api/catalog/pvt/collection/inactive'] as const
}

export function getApiCatalogPvtCollectionInactiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCollectionInactiveQueryKey>
  >({
    queryKey: getApiCatalogPvtCollectionInactiveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.collection.inactive.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCollectionInactive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCollectionInactiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCollectionInactiveQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey() {
  return ['api', '/api/catalog/pvt/collection/stockkeepingunit/importfileexample'] as const
}

export function getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >['error'],
    null
  >,
>(
  options: Parameters<
    typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey>
  >({
    queryKey: getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCollectionStockkeepingunitImportfileexample<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogPvtCollectionCollectionIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
) {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', params] as const
}

export function getApiCatalogPvtCollectionCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCollectionCollectionIdQueryKey>
  >({
    queryKey: getApiCatalogPvtCollectionCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCollectionCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCollectionCollectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtCollectionCollectionIdMutationKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', 'PUT'] as const
}

export function getPutApiCatalogPvtCollectionCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtCollectionCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.collection(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtCollectionCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtCollectionCollectionIdMutationKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtCollectionCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtCollectionCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.collection(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtCollectionCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCollectionCollectionIdPositionMutationKey() {
  return ['api', '/api/catalog/pvt/collection/{collectionId}/position', 'POST'] as const
}

export function getPostApiCatalogPvtCollectionCollectionIdPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtCollectionCollectionIdPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCollectionCollectionIdPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtCollectionCollectionIdPositionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtCollectionCollectionIdProductsQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/collection/{collectionId}/products', params, keyArgs] as const
}

export function getApiCatalogPvtCollectionCollectionIdProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCollectionCollectionIdProductsQueryKey>
  >({
    queryKey: getApiCatalogPvtCollectionCollectionIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .products.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCollectionCollectionIdProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdProductsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCollectionCollectionIdProductsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importexclude',
    'POST',
  ] as const
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importexclude']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importexclude']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importexclude']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importexclude']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .stockkeepingunit.importexclude.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importexclude']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog.pvt.collection
                >['stockkeepingunit']['importexclude']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importexclude']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importexclude']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/stockkeepingunit/importinsert',
    'POST',
  ] as const
}

export function getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importinsert']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.collection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.catalog.pvt.collection
          >['stockkeepingunit']['importinsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importinsert']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importinsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .stockkeepingunit.importinsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog.pvt.collection
        >['stockkeepingunit']['importinsert']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog.pvt.collection
                >['stockkeepingunit']['importinsert']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importinsert']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.collection
              >['stockkeepingunit']['importinsert']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
) {
  return ['api', '/api/catalog/pvt/collection/{collectionId}/subcollection', params] as const
}

export function getApiCatalogPvtCollectionCollectionIdSubcollectionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey>
  >({
    queryKey: getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(params)
        .subcollection.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtCollectionCollectionIdSubcollection<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.collection>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtCollectionCollectionIdSubcollectionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtProductMutationKey() {
  return ['api', '/api/catalog/pvt/product', 'POST'] as const
}

export function getPostApiCatalogPvtProductMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.product.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.product.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.product.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.product.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.product.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtProductMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtProductProductIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}', params] as const
}

export function getApiCatalogPvtProductProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtProductProductIdQueryKey>
  >({
    queryKey: getApiCatalogPvtProductProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtProductProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtProductProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtProductProductIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtProductProductIdMutationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}', 'PUT'] as const
}

export function getPutApiCatalogPvtProductProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtProductProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.product(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtProductProductIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtProductProductIdSalespolicyQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/salespolicy', params] as const
}

export function getApiCatalogPvtProductProductIdSalespolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtProductProductIdSalespolicyQueryKey>
  >({
    queryKey: getApiCatalogPvtProductProductIdSalespolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .salespolicy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtProductProductIdSalespolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtProductProductIdSalespolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtProductProductIdSalespolicyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
    'POST',
  ] as const
}

export function getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .salespolicy(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/salespolicy/{tradepolicyId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .salespolicy(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/similarcategory/', params] as const
}

export function getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey>
  >({
    queryKey: getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .similarcategory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtProductProductIdSimilarcategoryIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
    'POST',
  ] as const
}

export function getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .similarcategory(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/similarcategory/{categoryId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .similarcategory(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtProductProductIdSpecificationQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
) {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', params] as const
}

export function getApiCatalogPvtProductProductIdSpecificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtProductProductIdSpecificationQueryKey>
  >({
    queryKey: getApiCatalogPvtProductProductIdSpecificationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtProductProductIdSpecification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtProductProductIdSpecificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtProductProductIdSpecificationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtProductProductIdSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', 'POST'] as const
}

export function getPostApiCatalogPvtProductProductIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtProductProductIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .specification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtProductProductIdSpecificationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtProductProductIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .specification.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtProductProductIdSpecificationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/product/{productId}/specification/{specificationId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .specification(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtProductProductIdSpecificationSpecificationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.product>['specification']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['specification']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['specification']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtProductProductIdSpecificationvalueMutationKey() {
  return ['api', '/api/catalog/pvt/product/{productId}/specificationvalue', 'PUT'] as const
}

export function getPutApiCatalogPvtProductProductIdSpecificationvalueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtProductProductIdSpecificationvalueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .product(params)
        .specificationvalue.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtProductProductIdSpecificationvalue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtProductProductIdSpecificationvalueMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkuattachmentMutationKey() {
  return ['api', '/api/catalog/pvt/skuattachment', 'POST'] as const
}

export function getPostApiCatalogPvtSkuattachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkuattachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuattachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuattachment.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkuattachmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuattachmentMutationKey() {
  return ['api', '/api/catalog/pvt/skuattachment', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuattachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuattachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuattachment.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuattachment.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkuattachmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuattachment/{skuAttachmentAssociationId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuattachment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuattachment(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuattachment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkucomplementMutationKey() {
  return ['api', '/api/catalog/pvt/skucomplement', 'POST'] as const
}

export function getPostApiCatalogPvtSkucomplementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkucomplementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skucomplement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkucomplement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skucomplement.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkucomplementMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSkucomplementSkuComplementIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
) {
  return ['api', '/api/catalog/pvt/skucomplement/{skuComplementId}', params] as const
}

export function getApiCatalogPvtSkucomplementSkuComplementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSkucomplementSkuComplementIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSkucomplementSkuComplementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .skucomplement(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSkucomplementSkuComplementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSkucomplementSkuComplementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSkucomplementSkuComplementIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkucomplementSkuComplementIdMutationKey() {
  return ['api', '/api/catalog/pvt/skucomplement/{skuComplementId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkucomplementSkuComplementIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkucomplementSkuComplementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skucomplement(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkucomplementSkuComplementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkucomplementSkuComplementIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkuserviceMutationKey() {
  return ['api', '/api/catalog/pvt/skuservice', 'POST'] as const
}

export function getPostApiCatalogPvtSkuserviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservice.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkuserviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkuservice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skuservice.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservice.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkuserviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSkuserviceSkuServiceIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
) {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', params] as const
}

export function getApiCatalogPvtSkuserviceSkuServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSkuserviceSkuServiceIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSkuserviceSkuServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservice(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSkuserviceSkuServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSkuserviceSkuServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSkuserviceSkuServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSkuserviceSkuServiceIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservice>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSkuserviceSkuServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservice(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuserviceSkuServiceIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservice>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuserviceSkuServiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservice(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkuservicetypeMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicetype', 'POST'] as const
}

export function getPostApiCatalogPvtSkuservicetypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkuservicetypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservicetype.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkuservicetype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetype.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkuservicetypeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
) {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', params] as const
}

export function getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicetype(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservicetype(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicetype(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkuservicetypeattachmentMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicetypeattachment', 'POST'] as const
}

export function getPostApiCatalogPvtSkuservicetypeattachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkuservicetypeattachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservicetypeattachment.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkuservicetypeattachmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuservicetypeattachmentMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicetypeattachment', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuservicetypeattachmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuservicetypeattachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservicetypeattachment.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkuservicetypeattachmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/skuservicetypeattachment/{skuServiceTypeAttachmentId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicetypeattachment(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSkuservicevalueMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue', 'POST'] as const
}

export function getPostApiCatalogPvtSkuservicevalueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSkuservicevalueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.skuservicevalue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSkuservicevalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.skuservicevalue.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSkuservicevalueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
) {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', params] as const
}

export function getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicevalue(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicevalue(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationKey() {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicevalue(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/specification', 'POST'] as const
}

export function getPostApiCatalogPvtSpecificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.specification.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSpecification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.specification.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specification.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSpecificationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSpecificationNonstructuredQueryKey(
  options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/specification/nonstructured', keyArgs] as const
}

export function getApiCatalogPvtSpecificationNonstructuredQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredQueryKey>
  >({
    queryKey: getApiCatalogPvtSpecificationNonstructuredQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.specification.nonstructured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSpecificationNonstructured<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSpecificationNonstructuredQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredMutationKey() {
  return ['api', '/api/catalog/pvt/specification/nonstructured', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSpecificationNonstructuredMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specification.nonstructured.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSpecificationNonstructured<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSpecificationNonstructuredMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSpecificationNonstructuredIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
) {
  return ['api', '/api/catalog/pvt/specification/nonstructured/{Id}', params] as const
}

export function getApiCatalogPvtSpecificationNonstructuredIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSpecificationNonstructuredIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.specification
        .nonstructured(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSpecificationNonstructuredId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSpecificationNonstructuredIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredIdMutationKey() {
  return ['api', '/api/catalog/pvt/specification/nonstructured/{Id}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSpecificationNonstructuredIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSpecificationNonstructuredIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specification
        .nonstructured(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSpecificationNonstructuredId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSpecificationNonstructuredIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSpecificationSpecificationIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
) {
  return ['api', '/api/catalog/pvt/specification/{specificationId}', params] as const
}

export function getApiCatalogPvtSpecificationSpecificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSpecificationSpecificationIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSpecificationSpecificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .specification(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSpecificationSpecificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specification>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSpecificationSpecificationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSpecificationSpecificationIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSpecificationSpecificationIdMutationKey() {
  return ['api', '/api/catalog/pvt/specification/{specificationId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSpecificationSpecificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.specification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSpecificationSpecificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specification(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSpecificationSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSpecificationSpecificationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSpecificationgroupMutationKey() {
  return ['api', '/api/catalog/pvt/specificationgroup', 'POST'] as const
}

export function getPostApiCatalogPvtSpecificationgroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSpecificationgroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specificationgroup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSpecificationgroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specificationgroup.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSpecificationgroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSpecificationgroupGroupIdMutationKey() {
  return ['api', '/api/catalog/pvt/specificationgroup/{groupId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSpecificationgroupGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.specificationgroup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSpecificationgroupGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .specificationgroup(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSpecificationgroupGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specificationgroup>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSpecificationgroupGroupIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSpecificationvalueMutationKey() {
  return ['api', '/api/catalog/pvt/specificationvalue', 'POST'] as const
}

export function getPostApiCatalogPvtSpecificationvalueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSpecificationvalueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.specificationvalue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSpecificationvalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.specificationvalue.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSpecificationvalueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
) {
  return ['api', '/api/catalog/pvt/specificationvalue/{specificationValueId}', params] as const
}

export function getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .specificationvalue(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSpecificationvalueSpecificationValueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSpecificationvalueSpecificationValueIdMutationKey() {
  return ['api', '/api/catalog/pvt/specificationvalue/{specificationValueId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSpecificationvalueSpecificationValueIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSpecificationvalueSpecificationValueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .specificationvalue(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSpecificationvalueSpecificationValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCatalogPvtSpecificationvalueSpecificationValueIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitQueryKey(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/stockkeepingunit', keyArgs] as const
}

export function getApiCatalogPvtStockkeepingunitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtStockkeepingunitMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit', 'POST'] as const
}

export function getPostApiCatalogPvtStockkeepingunitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtStockkeepingunitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtStockkeepingunit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtStockkeepingunitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/copy/{skuIdfrom}/{skuIdto}/file/',
    'PUT',
  ] as const
}

export function getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.copy>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunit
        .copy(params)(params2)
        .file.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>['file']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit.copy>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
                >['file']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
              >['file']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>
              >['file']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/disassociate/{skuId}/file/{skuFileId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunit
        .disassociate(params)
        .file(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}', 'PUT'] as const
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtStockkeepingunitSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/attachment', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .attachment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdAttachment<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/complement', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .complement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdComplement<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0],
) {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/complement/{complementTypeId}',
    params,
    params2,
  ] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .complement(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdEanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .ean.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdEan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdEanQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitSkuIdEanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .ean.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdEanMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdEanEanMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}', 'POST'] as const
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtStockkeepingunitSkuIdEanEanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .ean(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtStockkeepingunitSkuIdEanEan<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean/{ean}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .ean(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdEanEan<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .file.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdFileQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdFileMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', 'POST'] as const
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtStockkeepingunitSkuIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitSkuIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .file.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}', 'PUT'] as const
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .file(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file/{skuFileId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .file(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', params] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'PUT'] as const
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'POST'] as const
}

export function getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specification', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specification.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog.pvt.stockkeepingunit
                >['specification']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/specification/{specificationId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specification(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/specificationvalue', 'PUT'] as const
}

export function getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(params)
        .specificationvalue.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog.pvt.stockkeepingunit
                >['specificationvalue']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.stockkeepingunit
              >['specificationvalue']['put']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.catalog.pvt.stockkeepingunit
              >['specificationvalue']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitkitQueryKey(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', keyArgs] as const
}

export function getApiCatalogPvtStockkeepingunitkitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitkitQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitkitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitkit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitkitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitkitQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtStockkeepingunitkitMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', 'POST'] as const
}

export function getPostApiCatalogPvtStockkeepingunitkitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtStockkeepingunitkitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtStockkeepingunitkitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitkitMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitkitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[0]
      options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitkitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[0]
            options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitkitMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtStockkeepingunitkitKitIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
) {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit/{kitId}', params] as const
}

export function getApiCatalogPvtStockkeepingunitkitKitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtStockkeepingunitkitKitIdQueryKey>
  >({
    queryKey: getApiCatalogPvtStockkeepingunitkitKitIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunitkit(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtStockkeepingunitkitKitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtStockkeepingunitkitKitIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtStockkeepingunitkitKitIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtStockkeepingunitkitKitIdMutationKey() {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit/{kitId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtStockkeepingunitkitKitIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtStockkeepingunitkitKitIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunitkit(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtStockkeepingunitkitKitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitkitKitIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSubcollectionMutationKey() {
  return ['api', '/api/catalog/pvt/subcollection', 'POST'] as const
}

export function getPostApiCatalogPvtSubcollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.subcollection.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.subcollection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSubcollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.subcollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSubcollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.subcollection.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.subcollection.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSubcollectionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogPvtSubcollectionSubCollectionIdQueryKey(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
) {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', params] as const
}

export function getApiCatalogPvtSubcollectionSubCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogPvtSubcollectionSubCollectionIdQueryKey>
  >({
    queryKey: getApiCatalogPvtSubcollectionSubCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogPvtSubcollectionSubCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogPvtSubcollectionSubCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogPvtSubcollectionSubCollectionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSubcollectionSubCollectionIdMutationKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.subcollection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSubcollectionSubCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.subcollection(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdMutationKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.subcollection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSubcollectionSubCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdBrandMutationKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}/brand', 'POST'] as const
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdBrandMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.subcollection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSubcollectionSubCollectionIdBrandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .brand.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSubcollectionSubCollectionIdBrand<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSubcollectionSubCollectionIdBrandMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{brandId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .brand(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/brand/{categoryId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .brand(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryMutationKey() {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}/category', 'POST'] as const
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.subcollection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .category.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSubcollectionSubCollectionIdCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit',
    'POST',
  ] as const
}

export function getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.subcollection>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .stockkeepingunit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdMutationKey() {
  return [
    'api',
    '/api/catalog/pvt/subcollection/{subCollectionId}/stockkeepingunit/{skuId}',
    'DELETE',
  ] as const
}

export function getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(params)
        .stockkeepingunit(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogPvtSupplierMutationKey() {
  return ['api', '/api/catalog/pvt/supplier', 'POST'] as const
}

export function getPostApiCatalogPvtSupplierMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog.pvt.supplier.post>[0]
      options: Parameters<typeof client.api.catalog.pvt.supplier.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogPvtSupplierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.supplier.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogPvtSupplier<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog.pvt.supplier.post>[0]
            options: Parameters<typeof client.api.catalog.pvt.supplier.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogPvtSupplierMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogPvtSupplierSupplierIdMutationKey() {
  return ['api', '/api/catalog/pvt/supplier/{supplierId}', 'PUT'] as const
}

export function getPutApiCatalogPvtSupplierSupplierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.supplier>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogPvtSupplierSupplierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.supplier(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogPvtSupplierSupplierIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiCatalogPvtSupplierSupplierIdMutationKey() {
  return ['api', '/api/catalog/pvt/supplier/{supplierId}', 'DELETE'] as const
}

export function getDeleteApiCatalogPvtSupplierSupplierIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog.pvt.supplier>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiCatalogPvtSupplierSupplierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog.pvt.supplier(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiCatalogPvtSupplierSupplierIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
) {
  return ['api', '/api/catalog_system/pub/category/tree/{categoryLevels}', params] as const
}

export function getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey>
  >({
    queryKey: getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.category
        .tree(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubCategoryTreeCategoryLevels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.category.tree>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubProductsVariationsProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
) {
  return ['api', '/api/catalog_system/pub/products/variations/{productId}', params] as const
}

export function getApiCatalogSystemPubProductsVariationsProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubProductsVariationsProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubProductsVariationsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .variations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubProductsVariationsProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.products.variations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubProductsVariationsProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubProductsVariationsProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
) {
  return ['api', '/api/catalog_system/pub/saleschannel/{salesChannelId}', params] as const
}

export function getApiCatalogSystemPubSaleschannelSalesChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub
        .saleschannel(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSaleschannelSalesChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.saleschannel>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSaleschannelSalesChannelIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsMutationKey() {
  return ['api', '/api/catalog_system/pub/sku/stockkeepingunitidsbyrefids', 'POST'] as const
}

export function getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>[0]
      options: Parameters<
        typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefids<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
            >[0]
            options: Parameters<
              typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listByCategoryId/{categoryId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.catalog_system.pub.specification.field.listByCategoryId
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.specification.field
        .listByCategoryId(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    typeof client.api.catalog_system.pub.specification.field.listByCategoryId
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.specification.field.listByCategoryId
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/{categoryId}',
    params,
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey
    >
  >({
    queryKey:
      getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.specification.field
        .listTreeByCategoryId(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/fieldGet/{fieldId}', params] as const
}

export function getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .fieldGet(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSpecificationFieldGetFieldId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/fieldvalue/{fieldId}', params] as const
}

export function getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .fieldvalue(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSpecificationFieldvalueFieldId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
) {
  return ['api', '/api/catalog_system/pub/specification/groupGet/{groupId}', params] as const
}

export function getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .groupGet(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPubSpecificationGroupGetGroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtBrandListQueryKey() {
  return ['api', '/api/catalog_system/pvt/brand/list'] as const
}

export function getApiCatalogSystemPvtBrandListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtBrandListQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtBrandListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.brand.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtBrandList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtBrandListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtBrandListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtBrandPagedlistQueryKey(
  options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/brand/pagedlist', keyArgs] as const
}

export function getApiCatalogSystemPvtBrandPagedlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtBrandPagedlistQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtBrandPagedlistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.brand.pagedlist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtBrandPagedlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtBrandPagedlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtBrandPagedlistQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtBrandBrandIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.brand>[0],
) {
  return ['api', '/api/catalog_system/pvt/brand/{brandId}', params] as const
}

export function getApiCatalogSystemPvtBrandBrandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.brand>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtBrandBrandIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtBrandBrandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .brand(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtBrandBrandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.brand>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtBrandBrandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtBrandBrandIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtCollectionSearchQueryKey(
  options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/collection/search', keyArgs] as const
}

export function getApiCatalogSystemPvtCollectionSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtCollectionSearchQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtCollectionSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.collection.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtCollectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtCollectionSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtCollectionSearchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/collection/search/{searchTerms}',
    params,
    keyArgs,
  ] as const
}

export function getApiCatalogSystemPvtCollectionSearchSearchTermsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.collection
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtCollectionSearchSearchTerms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.collection.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtCollectionSearchSearchTermsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtCommercialconditionListQueryKey() {
  return ['api', '/api/catalog_system/pvt/commercialcondition/list'] as const
}

export function getApiCatalogSystemPvtCommercialconditionListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtCommercialconditionListQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtCommercialconditionListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.commercialcondition.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtCommercialconditionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtCommercialconditionListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtCommercialconditionListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/commercialcondition/{commercialConditionId}',
    params,
  ] as const
}

export function getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .commercialcondition(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtCommercialconditionCommercialConditionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/GetIndexedInfo/{productId}', params] as const
}

export function getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .GetIndexedInfo(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtProductsGetIndexedInfoProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey(
  options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/products/GetProductAndSkuIds', keyArgs] as const
}

export function getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.products.GetProductAndSkuIds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtProductsGetProductAndSkuIds<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtProductsProductgetProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/productget/{productId}', params] as const
}

export function getApiCatalogSystemPvtProductsProductgetProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtProductsProductgetProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtProductsProductgetProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .productget(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtProductsProductgetProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.products.productget>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtProductsProductgetProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtProductsProductgetProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/productgetbyrefid/{refId}', params] as const
}

export function getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .productgetbyrefid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtProductsProductgetbyrefidRefId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
) {
  return ['api', '/api/catalog_system/pvt/products/{productId}/specification', params] as const
}

export function getApiCatalogSystemPvtProductsProductIdSpecificationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .products(params)
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtProductsProductIdSpecification<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtProductsProductIdSpecificationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtProductsProductIdSpecificationMutationKey() {
  return ['api', '/api/catalog_system/pvt/products/{productId}/specification', 'POST'] as const
}

export function getPostApiCatalogSystemPvtProductsProductIdSpecificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog_system.pvt.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtProductsProductIdSpecificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .products(params)
        .specification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtProductsProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogSystemPvtProductsProductIdSpecificationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSaleschannelListQueryKey() {
  return ['api', '/api/catalog_system/pvt/saleschannel/list'] as const
}

export function getApiCatalogSystemPvtSaleschannelListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSaleschannelListQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSaleschannelListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.saleschannel.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSaleschannelList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSaleschannelListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSaleschannelListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogSystemPvtSellerMutationKey() {
  return ['api', '/api/catalog_system/pvt/seller', 'PUT'] as const
}

export function getPutApiCatalogSystemPvtSellerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.seller.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.seller.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSystemPvtSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.seller.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.seller.put>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.seller.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogSystemPvtSellerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSellerMutationKey() {
  return ['api', '/api/catalog_system/pvt/seller', 'POST'] as const
}

export function getPostApiCatalogSystemPvtSellerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.seller.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.seller.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSellerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.seller.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.seller.post>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.seller.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogSystemPvtSellerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSellerListQueryKey(
  options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/seller/list', keyArgs] as const
}

export function getApiCatalogSystemPvtSellerListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSellerListQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSellerListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.seller.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSellerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSellerListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSellerListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSellerSellerIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.seller>[0],
) {
  return ['api', '/api/catalog_system/pvt/seller/{sellerId}', params] as const
}

export function getApiCatalogSystemPvtSellerSellerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.seller>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSellerSellerIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSellerSellerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .seller(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSellerSellerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.seller>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSellerSellerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSellerSellerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSellersSellerIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
) {
  return ['api', '/api/catalog_system/pvt/sellers/{sellerId}', params] as const
}

export function getApiCatalogSystemPvtSellersSellerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSellersSellerIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSellersSellerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .sellers(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSellersSellerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sellers>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSellersSellerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSellersSellerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSkuAssociateattachmentsMutationKey() {
  return ['api', '/api/catalog_system/pvt/sku/associateattachments', 'POST'] as const
}

export function getPostApiCatalogSystemPvtSkuAssociateattachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSkuAssociateattachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku.associateattachments.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSkuAssociateattachments<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.sku.associateattachments.post>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.sku.associateattachments.post
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogSystemPvtSkuAssociateattachmentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/complements/{parentSkuId}/{type}',
    params,
    params2,
  ] as const
}

export function getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .complements(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuComplementsParentSkuIdType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/{productId}',
    params,
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitByProductId(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/{alternateId}',
    params,
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyalternateId(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
) {
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitbyean/{ean}', params] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyean(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitbyeanEan<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/{skuId}',
    params,
    keyArgs,
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
) {
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/{refId}', params] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitidbyrefid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey(
  options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitids', keyArgs] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.sku.stockkeepingunitids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitids<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey(
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pvt/sku/stockkeepingunitidsbysaleschannel', keyArgs] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >['error'],
    null
  >,
>(
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationKey() {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  params2: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.skuseller
        .changenotification(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  params2: () => Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>
              >['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdMutationKey() {
  return ['api', '/api/catalog_system/pvt/skuseller/changenotification/{skuId}', 'POST'] as const
}

export function getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.skuseller
        .changenotification(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSkusellerChangenotificationSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pvt.skuseller.changenotification
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdMutationKey() {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
    'POST',
  ] as const
}

export function getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.remove>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.skuseller
        .remove(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.skuseller.remove>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}',
    params,
    params2,
  ] as const
}

export function getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt
        .skuseller(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSkusellerSellerIdSellerSkuId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.skuseller>[0],
  params2: () => Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiCatalogSystemPvtSpecificationFieldMutationKey() {
  return ['api', '/api/catalog_system/pvt/specification/field', 'PUT'] as const
}

export function getPutApiCatalogSystemPvtSpecificationFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSystemPvtSpecificationFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification.field.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.specification.field.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogSystemPvtSpecificationFieldMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSpecificationFieldMutationKey() {
  return ['api', '/api/catalog_system/pvt/specification/field', 'POST'] as const
}

export function getPostApiCatalogSystemPvtSpecificationFieldMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSpecificationFieldMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification.field.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[0]
            options: Parameters<typeof client.api.catalog_system.pvt.specification.field.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogSystemPvtSpecificationFieldMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiCatalogSystemPvtSpecificationFieldValueMutationKey() {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue', 'PUT'] as const
}

export function getPutApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSystemPvtSpecificationFieldValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification.fieldValue.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.put>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.specification.fieldValue.put
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiCatalogSystemPvtSpecificationFieldValueMutationKey() {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue', 'POST'] as const
}

export function getPostApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[0]
      options: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSystemPvtSpecificationFieldValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification.fieldValue.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue.post>[0]
            options: Parameters<
              typeof client.api.catalog_system.pvt.specification.fieldValue.post
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
) {
  return ['api', '/api/catalog_system/pvt/specification/fieldValue/{fieldValueId}', params] as const
}

export function getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification
        .fieldValue(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSpecificationFieldValueFieldValueId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
) {
  return [
    'api',
    '/api/catalog_system/pvt/specification/groupbycategory/{categoryId}',
    params,
  ] as const
}

export function getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey>
  >({
    queryKey: getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.catalog_system.pvt.specification
        .groupbycategory(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.catalog_system.pvt.specification.groupbycategory
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
