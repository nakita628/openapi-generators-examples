import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useApiAddonPvtGiftlistGetListId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddonPvtGiftlistGetListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiAddonPvtGiftlistGetListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAddonPvtGiftlistGetListId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddonPvtGiftlistGetListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiAddonPvtGiftlistGetListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiAddonPvtReviewGetProductRateProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddonPvtReviewGetProductRateProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiAddonPvtReviewGetProductRateProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAddonPvtReviewGetProductRateProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddonPvtReviewGetProductRateProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiAddonPvtReviewGetProductRateProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtAttachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtAttachmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtAttachmentAttachmentid<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtAttachmentAttachmentidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtAttachmentAttachmentidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtAttachmentAttachmentid<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtAttachmentAttachmentidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtAttachmentAttachmentidQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtAttachmentAttachmentidMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtAttachmentAttachmentid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.attachment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtAttachmentAttachmentidMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtAttachments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiCatalogPvtAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtAttachments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiCatalogPvtAttachmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostApiCatalogPvtBrand<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.brand.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtBrandMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtBrandBrandId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtBrandBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtBrandBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtBrandBrandId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtBrandBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtBrandBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtBrandBrandIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtBrandBrandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.brand>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtBrandBrandIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCategory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.category.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtCategoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCategoryCategoryId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCategoryCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCategoryCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCategoryCategoryId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCategoryCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCategoryCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtCategoryCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.category>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtCategoryCategoryIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtCollectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCollectionIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtCollectionIndexMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCollectionInactive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionInactiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCollectionInactiveQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCollectionInactive<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionInactiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCollectionInactiveQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCollectionStockkeepingunitImportfileexample<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCollectionStockkeepingunitImportfileexample<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCollectionCollectionId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCollectionCollectionId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtCollectionCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtCollectionCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtCollectionCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCollectionCollectionIdPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtCollectionCollectionIdPositionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCollectionCollectionIdProducts<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCollectionCollectionIdProducts<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexclude<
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
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportexcludeMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsert<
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
  params: Parameters<typeof client.api.catalog.pvt.collection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogPvtCollectionCollectionIdStockkeepingunitImportinsertMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtCollectionCollectionIdSubcollection<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdSubcollectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtCollectionCollectionIdSubcollection<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtCollectionCollectionIdSubcollectionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtProductMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtProductProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtProductProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtProductProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtProductProductIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtProductProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtProductProductIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtProductProductIdSalespolicy<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSalespolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtProductProductIdSalespolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtProductProductIdSalespolicy<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSalespolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtProductProductIdSalespolicyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtProductProductIdSalespolicyTradepolicyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtProductProductIdSimilarcategoryIndex<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtProductProductIdSimilarcategoryIndex<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtProductProductIdSimilarcategoryCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtProductProductIdSpecification<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSpecificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtProductProductIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtProductProductIdSpecification<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtProductProductIdSpecificationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtProductProductIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtProductProductIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtProductProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtProductProductIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtProductProductIdSpecificationSpecificationId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtProductProductIdSpecificationSpecificationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtProductProductIdSpecificationvalue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specificationvalue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.product>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtProductProductIdSpecificationvalueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkuattachmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkuattachmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuattachment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuattachment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtSkuattachmentSkuAttachmentAssociationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkucomplement<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skucomplement.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkucomplementMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSkucomplementSkuComplementId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkucomplementSkuComplementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSkucomplementSkuComplementIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSkucomplementSkuComplementId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkucomplementSkuComplementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSkucomplementSkuComplementIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkucomplementSkuComplementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skucomplement>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkucomplementSkuComplementIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkuservice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkuserviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSkuserviceSkuServiceId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuserviceSkuServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSkuserviceSkuServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSkuserviceSkuServiceId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuserviceSkuServiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSkuserviceSkuServiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuserviceSkuServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservice>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkuserviceSkuServiceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkuservicetype<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetype.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkuservicetypeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSkuservicetypeSkuServiceTypeId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSkuservicetypeSkuServiceTypeId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetype>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkuservicetypeSkuServiceTypeIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkuservicetypeattachmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuservicetypeattachment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkuservicetypeattachmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetypeattachment>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtSkuservicetypeattachmentSkuServiceTypeAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSkuservicevalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.skuservicevalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSkuservicevalueMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSkuservicevalueSkuServiceValueId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSkuservicevalueSkuServiceValueId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSkuservicevalueSkuServiceValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']>[0]
          options: Parameters<
            ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSkuservicevalueSkuServiceValueIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSpecification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSpecificationNonstructured<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSpecificationNonstructuredQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSpecificationNonstructured<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSpecificationNonstructuredQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSpecificationNonstructured<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSpecificationNonstructuredMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSpecificationNonstructuredId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSpecificationNonstructuredIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSpecificationNonstructuredId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSpecificationNonstructuredIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSpecificationNonstructuredId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSpecificationNonstructuredIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSpecificationSpecificationId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationSpecificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSpecificationSpecificationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSpecificationSpecificationId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationSpecificationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSpecificationSpecificationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSpecificationSpecificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.specification>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSpecificationSpecificationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSpecificationgroup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationgroup.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSpecificationgroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSpecificationgroupGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationgroup>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationgroup>['put']>>,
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSpecificationgroupGroupIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSpecificationvalue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.specificationvalue.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSpecificationvalueMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSpecificationvalueSpecificationValueId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSpecificationvalueSpecificationValueId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSpecificationvalueSpecificationValueId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.specificationvalue>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['put']>>,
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSpecificationvalueSpecificationValueIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtStockkeepingunit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtStockkeepingunitMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndex<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutApiCatalogPvtStockkeepingunitCopySkuIdfromSkuIdtoFileIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtStockkeepingunitDisassociateSkuIdFileSkuFileIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtStockkeepingunitSkuId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdAttachment<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdAttachment<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdComplement<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdComplement<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdEan<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdEanQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdEan<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdEanQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdEan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdEanMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtStockkeepingunitSkuIdEanEan<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdEanEan<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdEanEanMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdFile<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdFileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdFile<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdFileQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdFileMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdFileSkuFileIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitSkuIdSpecification<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitSkuIdSpecification<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtStockkeepingunitSkuIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtStockkeepingunitSkuIdSpecification<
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
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdSpecification<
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
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtStockkeepingunitSkuIdSpecificationSpecificationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalue<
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
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specificationvalue']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutApiCatalogPvtStockkeepingunitSkuIdSpecificationvalueMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitkit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitkitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitkitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitkit<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitkitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitkitQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtStockkeepingunitkitMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitkit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitkitMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtStockkeepingunitkitKitId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitkitKitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtStockkeepingunitkitKitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtStockkeepingunitkitKitId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtStockkeepingunitkitKitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtStockkeepingunitkitKitIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtStockkeepingunitkitKitId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtStockkeepingunitkitKitIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSubcollection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog.pvt.subcollection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSubcollectionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogPvtSubcollectionSubCollectionId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSubcollectionSubCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogPvtSubcollectionSubCollectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogPvtSubcollectionSubCollectionId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogPvtSubcollectionSubCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogPvtSubcollectionSubCollectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSubcollectionSubCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSubcollectionSubCollectionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSubcollectionSubCollectionIdBrand<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSubcollectionSubCollectionIdBrandMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandBrandIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtSubcollectionSubCollectionIdBrandCategoryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSubcollectionSubCollectionIdCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['category']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSubcollectionSubCollectionIdCategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunit<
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
  params: Parameters<typeof client.api.catalog.pvt.subcollection>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteApiCatalogPvtSubcollectionSubCollectionIdStockkeepingunitSkuIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogPvtSupplier<
  TError = Exclude<Awaited<ReturnType<typeof client.api.catalog.pvt.supplier.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogPvtSupplierMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogPvtSupplierSupplierIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteApiCatalogPvtSupplierSupplierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.supplier>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog.pvt.supplier>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiCatalogPvtSupplierSupplierIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubCategoryTreeCategoryLevels<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubCategoryTreeCategoryLevels<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubProductsVariationsProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubProductsVariationsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubProductsVariationsProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubProductsVariationsProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubProductsVariationsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubProductsVariationsProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSaleschannelSalesChannelId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSaleschannelSalesChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSaleschannelSalesChannelId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSaleschannelSalesChannelIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPubSkuStockkeepingunitidsbyrefids<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pub.sku.stockkeepingunitidsbyrefids.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPubSkuStockkeepingunitidsbyrefidsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSpecificationFieldGetFieldId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSpecificationFieldGetFieldId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSpecificationFieldvalueFieldId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSpecificationFieldvalueFieldId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPubSpecificationGroupGetGroupId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPubSpecificationGroupGetGroupId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtBrandList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtBrandListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtBrandList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtBrandListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtBrandPagedlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandPagedlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtBrandPagedlistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtBrandPagedlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandPagedlistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtBrandPagedlistQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtBrandBrandId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtBrandBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtBrandBrandId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtBrandBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtBrandBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtCollectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCollectionSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtCollectionSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtCollectionSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCollectionSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtCollectionSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtCollectionSearchSearchTerms<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtCollectionSearchSearchTermsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtCollectionSearchSearchTerms<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtCollectionSearchSearchTermsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtCommercialconditionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCommercialconditionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtCommercialconditionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtCommercialconditionList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCommercialconditionListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtCommercialconditionListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtCommercialconditionCommercialConditionId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtCommercialconditionCommercialConditionId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtProductsGetIndexedInfoProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtProductsGetIndexedInfoProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtProductsGetProductAndSkuIds<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtProductsGetProductAndSkuIds<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtProductsProductgetProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtProductsProductgetProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtProductsProductgetProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtProductsProductgetProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtProductsProductgetProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtProductsProductgetProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtProductsProductgetbyrefidRefId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtProductsProductgetbyrefidRefId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtProductsProductIdSpecification<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtProductsProductIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtProductsProductIdSpecification<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtProductsProductIdSpecificationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtProductsProductIdSpecification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.catalog_system.pvt.products>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPvtProductsProductIdSpecificationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSaleschannelList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSaleschannelListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSaleschannelListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSaleschannelList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSaleschannelListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSaleschannelListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogSystemPvtSellerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSeller<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPvtSellerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSellerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellerListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSellerListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSellerList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellerListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSellerListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSellerSellerId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellerSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSellerSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSellerSellerId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellerSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSellerSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSellersSellerId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellersSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSellersSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSellersSellerId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSellersSellerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSellersSellerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSkuAssociateattachments<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.sku.associateattachments.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPvtSkuAssociateattachmentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuComplementsParentSkuIdType<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuComplementsParentSkuIdType<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
        ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitbyeanEan<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitbyeanEan<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitbyidSkuId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitids<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitids<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannel<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogSystemPvtSkusellerChangenotificationSellerIdSellerSkuIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSkusellerChangenotificationSkuId<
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
  params: Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogSystemPvtSkusellerChangenotificationSkuIdMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuId<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostApiCatalogSystemPvtSkusellerRemoveSellerIdSellerSkuIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSkusellerSellerIdSellerSkuId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSkusellerSellerIdSellerSkuId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogSystemPvtSpecificationFieldMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSpecificationField<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.field.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPvtSpecificationFieldMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiCatalogSystemPvtSpecificationFieldValue<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSystemPvtSpecificationFieldValueMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSpecificationFieldValueFieldValueId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSpecificationFieldValueFieldValueId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSystemPvtSpecificationGroupbycategoryCategoryId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
