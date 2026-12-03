import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAddonPvtGiftlistGetListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.giftlist.get>[0]>,
) {
  return ['api', '/api/addon/pvt/giftlist/get/{listId}', toValue(params)] as const
}

export function getApiAddonPvtGiftlistGetListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.giftlist.get>[0]>,
  options: Parameters<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAddonPvtGiftlistGetListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.addon.pvt.giftlist
        .get(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.giftlist.get>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.addon.pvt.giftlist.get>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAddonPvtGiftlistGetListIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiAddonPvtGiftlistGetListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.addon.pvt.giftlist
          .get(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAddonPvtReviewGetProductRateProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0]>,
) {
  return ['api', '/api/addon/pvt/review/GetProductRate/{productId}', toValue(params)] as const
}

export function getApiAddonPvtReviewGetProductRateProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0]>,
  options: Parameters<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAddonPvtReviewGetProductRateProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.addon.pvt.review
        .GetProductRate(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.addon.pvt.review.GetProductRate>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.addon.pvt.review.GetProductRate>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAddonPvtReviewGetProductRateProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiAddonPvtReviewGetProductRateProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.addon.pvt.review
          .GetProductRate(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>,
) {
  return ['api', '/api/catalog/pvt/attachment/{attachmentid}', toValue(params)] as const
}

export function getApiCatalogPvtAttachmentAttachmentidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtAttachmentAttachmentidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .attachment(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.attachment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtAttachmentAttachmentidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtAttachmentAttachmentidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .attachment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .attachment(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .attachment(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.attachment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogPvtAttachmentsQueryOptions(
  options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0],
) {
  return {
    queryKey: getApiCatalogPvtAttachmentsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.attachments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.attachments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.catalog.pvt.attachments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiCatalogPvtAttachmentsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.attachments.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>,
) {
  return ['api', '/api/catalog/pvt/brand/{brandId}', toValue(params)] as const
}

export function getApiCatalogPvtBrandBrandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.brand>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtBrandBrandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .brand(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtBrandBrandIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtBrandBrandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .brand(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt.brand(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .brand(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.brand>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.category>[0]>,
) {
  return ['api', '/api/catalog/pvt/category/{categoryId}', toValue(params)] as const
}

export function getApiCatalogPvtCategoryCategoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.category>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.category>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtCategoryCategoryIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .category(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.category>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.category>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCategoryCategoryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtCategoryCategoryIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .category(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.category>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .category(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.category>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogPvtCollectionInactiveQueryOptions(
  options: Parameters<typeof client.api.catalog.pvt.collection.inactive.get>[0],
) {
  return {
    queryKey: getApiCatalogPvtCollectionInactiveQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.collection.inactive.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.collection.inactive.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCollectionInactiveQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogPvtCollectionInactiveQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.collection.inactive.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey() {
  return ['api', '/api/catalog/pvt/collection/stockkeepingunit/importfileexample'] as const
}

export function getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryOptions(
  options: Parameters<
    typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
  >[0],
) {
  return {
    queryKey: getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogPvtCollectionStockkeepingunitImportfileexampleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.api.catalog.pvt.collection.stockkeepingunit.importfileexample.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogPvtCollectionCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
) {
  return ['api', '/api/catalog/pvt/collection/{collectionId}', toValue(params)] as const
}

export function getApiCatalogPvtCollectionCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtCollectionCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtCollectionCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .collection(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .collection(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>) {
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
        .collection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/products',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiCatalogPvtCollectionCollectionIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogPvtCollectionCollectionIdProductsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(toValue(params))
        .products.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.collection>['products']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogPvtCollectionCollectionIdProductsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>) {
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
        .collection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>) {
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
        .collection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
) {
  return [
    'api',
    '/api/catalog/pvt/collection/{collectionId}/subcollection',
    toValue(params),
  ] as const
}

export function getApiCatalogPvtCollectionCollectionIdSubcollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .collection(toValue(params))
        .subcollection.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.collection>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.collection>['subcollection']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtCollectionCollectionIdSubcollectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .collection(toValue(params))
          .subcollection.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
) {
  return ['api', '/api/catalog/pvt/product/{productId}', toValue(params)] as const
}

export function getApiCatalogPvtProductProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtProductProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .product(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtProductProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtProductProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .product(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .product(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
) {
  return ['api', '/api/catalog/pvt/product/{productId}/salespolicy', toValue(params)] as const
}

export function getApiCatalogPvtProductProductIdSalespolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtProductProductIdSalespolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .product(toValue(params))
        .salespolicy.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtProductProductIdSalespolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtProductProductIdSalespolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .product(toValue(params))
          .salespolicy.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0]
  >,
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
        .product(toValue(params))
        .salespolicy(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0]
  >,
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
        .product(toValue(params))
        .salespolicy(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['salespolicy']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
) {
  return ['api', '/api/catalog/pvt/product/{productId}/similarcategory/', toValue(params)] as const
}

export function getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .product(toValue(params))
        .similarcategory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogPvtProductProductIdSimilarcategoryIndexQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .product(toValue(params))
          .similarcategory.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0]
  >,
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
        .product(toValue(params))
        .similarcategory(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0]
  >,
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
        .product(toValue(params))
        .similarcategory(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['similarcategory']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
) {
  return ['api', '/api/catalog/pvt/product/{productId}/specification', toValue(params)] as const
}

export function getApiCatalogPvtProductProductIdSpecificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtProductProductIdSpecificationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .product(toValue(params))
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.product>['specification']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtProductProductIdSpecificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtProductProductIdSpecificationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .product(toValue(params))
          .specification.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>) {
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
        .product(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>) {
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
        .product(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']>[0]
  >,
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
        .product(toValue(params))
        .specification(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.product>['specification']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>) {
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
        .product(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.product>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuattachment>[0]>) {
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
        .skuattachment(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuattachment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skucomplement>[0]>,
) {
  return ['api', '/api/catalog/pvt/skucomplement/{skuComplementId}', toValue(params)] as const
}

export function getApiCatalogPvtSkucomplementSkuComplementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skucomplement>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSkucomplementSkuComplementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .skucomplement(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skucomplement>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skucomplement>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSkucomplementSkuComplementIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSkucomplementSkuComplementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .skucomplement(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skucomplement>[0]>) {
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
        .skucomplement(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skucomplement>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>,
) {
  return ['api', '/api/catalog/pvt/skuservice/{skuServiceId}', toValue(params)] as const
}

export function getApiCatalogPvtSkuserviceSkuServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSkuserviceSkuServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservice(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservice>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSkuserviceSkuServiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSkuserviceSkuServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservice(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .skuservice(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .skuservice(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservice>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>,
) {
  return ['api', '/api/catalog/pvt/skuservicetype/{skuServiceTypeId}', toValue(params)] as const
}

export function getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicetype(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicetype>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSkuservicetypeSkuServiceTypeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicetype(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .skuservicetype(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>) {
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
        .skuservicetype(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetype>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0]>) {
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
        .skuservicetypeattachment(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicetypeattachment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>,
) {
  return ['api', '/api/catalog/pvt/skuservicevalue/{skuServiceValueId}', toValue(params)] as const
}

export function getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .skuservicevalue(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.skuservicevalue>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSkuservicevalueSkuServiceValueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .skuservicevalue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>) {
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
        .skuservicevalue(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>) {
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
        .skuservicevalue(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.skuservicevalue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogPvtSpecificationNonstructuredQueryOptions(
  options: Parameters<typeof client.api.catalog.pvt.specification.nonstructured.get>[0],
) {
  return {
    queryKey: getApiCatalogPvtSpecificationNonstructuredQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.specification.nonstructured.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.specification.nonstructured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogPvtSpecificationNonstructuredQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.specification.nonstructured.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]
  >,
) {
  return ['api', '/api/catalog/pvt/specification/nonstructured/{Id}', toValue(params)] as const
}

export function getApiCatalogPvtSpecificationNonstructuredIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSpecificationNonstructuredIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.specification
        .nonstructured(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.specification.nonstructured>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSpecificationNonstructuredIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSpecificationNonstructuredIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.specification
          .nonstructured(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]
  >,
) {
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
        .nonstructured(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.specification.nonstructured>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specification>[0]>,
) {
  return ['api', '/api/catalog/pvt/specification/{specificationId}', toValue(params)] as const
}

export function getApiCatalogPvtSpecificationSpecificationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specification>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.specification>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSpecificationSpecificationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .specification(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specification>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.specification>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSpecificationSpecificationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSpecificationSpecificationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .specification(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specification>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .specification(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationgroup>[0]>) {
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
        .specificationgroup(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationgroup>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]>,
) {
  return [
    'api',
    '/api/catalog/pvt/specificationvalue/{specificationValueId}',
    toValue(params),
  ] as const
}

export function getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .specificationvalue(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.specificationvalue>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogPvtSpecificationvalueSpecificationValueIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .specificationvalue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]>) {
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
        .specificationvalue(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.specificationvalue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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

export function getApiCatalogPvtStockkeepingunitQueryOptions(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunit.get>[0],
) {
  return {
    queryKey: getApiCatalogPvtStockkeepingunitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogPvtStockkeepingunitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunit.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit.copy>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>[0]
  >,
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
        .copy(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit.copy>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.copy>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']>[0]
  >,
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
        .disassociate(toValue(params))
        .file(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit.disassociate>['file']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/attachment', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .attachment.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['attachment']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdAttachmentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .attachment.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/complement', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .complement.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdComplementQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .complement.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0]
  >,
) {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/complement/{complementTypeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .complement(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['complement']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogPvtStockkeepingunitSkuIdComplementComplementTypeIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .complement(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/ean', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdEanQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .ean.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdEanQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .ean.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0]
  >,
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
        .stockkeepingunit(toValue(params))
        .ean(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0]
  >,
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
        .stockkeepingunit(toValue(params))
        .ean(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['ean']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunit/{skuId}/file', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .file.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .file.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0]
  >,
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
        .stockkeepingunit(toValue(params))
        .file(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0]
  >,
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
        .stockkeepingunit(toValue(params))
        .file(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['file']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
) {
  return [
    'api',
    '/api/catalog/pvt/stockkeepingunit/{skuId}/specification',
    toValue(params),
  ] as const
}

export function getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunit(toValue(params))
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitSkuIdSpecificationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunit(toValue(params))
          .specification.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']>[0]
  >,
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
        .stockkeepingunit(toValue(params))
        .specification(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunit>['specification']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>) {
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
        .stockkeepingunit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        >,
        { mutationFn?: unknown }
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

export function getApiCatalogPvtStockkeepingunitkitQueryOptions(
  options: Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit.get>[0],
) {
  return {
    queryKey: getApiCatalogPvtStockkeepingunitkitQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitkitQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogPvtStockkeepingunitkitQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt.stockkeepingunitkit.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]>,
) {
  return ['api', '/api/catalog/pvt/stockkeepingunitkit/{kitId}', toValue(params)] as const
}

export function getApiCatalogPvtStockkeepingunitkitKitIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtStockkeepingunitkitKitIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .stockkeepingunitkit(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog.pvt.stockkeepingunitkit>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtStockkeepingunitkitKitIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtStockkeepingunitkitKitIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .stockkeepingunitkit(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]>) {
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
        .stockkeepingunitkit(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.stockkeepingunitkit>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
) {
  return ['api', '/api/catalog/pvt/subcollection/{subCollectionId}', toValue(params)] as const
}

export function getApiCatalogPvtSubcollectionSubCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogPvtSubcollectionSubCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog.pvt
        .subcollection(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog.pvt.subcollection>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogPvtSubcollectionSubCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogPvtSubcollectionSubCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog.pvt
          .subcollection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .subcollection(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>) {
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
        .subcollection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>) {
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
        .subcollection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0]
  >,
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
        .subcollection(toValue(params))
        .brand(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0]
  >,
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
        .subcollection(toValue(params))
        .brand(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['brand']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>) {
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
        .subcollection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>) {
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
        .subcollection(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']>[0]
  >,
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
        .subcollection(toValue(params))
        .stockkeepingunit(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.subcollection>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog.pvt.subcollection>['stockkeepingunit']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.supplier>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .supplier(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.supplier>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.supplier>[0]>) {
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
      const { data, error } = await client.api.catalog.pvt
        .supplier(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog.pvt.supplier>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.category.tree>[0]>,
) {
  return ['api', '/api/catalog_system/pub/category/tree/{categoryLevels}', toValue(params)] as const
}

export function getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.category.tree>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.category
        .tree(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.category.tree>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.category.tree>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubCategoryTreeCategoryLevelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.category
          .tree(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubProductsVariationsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.variations>[0]>,
) {
  return [
    'api',
    '/api/catalog_system/pub/products/variations/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubProductsVariationsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.variations>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubProductsVariationsProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.products
        .variations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.products.variations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.products.variations>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubProductsVariationsProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubProductsVariationsProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.products
          .variations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.saleschannel>[0]>,
) {
  return ['api', '/api/catalog_system/pub/saleschannel/{salesChannelId}', toValue(params)] as const
}

export function getApiCatalogSystemPubSaleschannelSalesChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.saleschannel>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub
        .saleschannel(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pub.saleschannel>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pub.saleschannel>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubSaleschannelSalesChannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub
          .saleschannel(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listByCategoryId/{categoryId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.specification.field
        .listByCategoryId(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listByCategoryId>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubSpecificationFieldListByCategoryIdCategoryIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listByCategoryId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/field/listTreeByCategoryId/{categoryId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.specification.field
        .listTreeByCategoryId(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.field.listTreeByCategoryId>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubSpecificationFieldListTreeByCategoryIdCategoryIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.specification.field
          .listTreeByCategoryId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/fieldGet/{fieldId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .fieldGet(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldGet>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.fieldGet>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubSpecificationFieldGetFieldIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldGet(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/fieldvalue/{fieldId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .fieldvalue(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.fieldvalue>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.fieldvalue>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPubSpecificationFieldvalueFieldIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .fieldvalue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pub/specification/groupGet/{groupId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pub.specification
        .groupGet(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pub.specification.groupGet>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pub.specification.groupGet>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPubSpecificationGroupGetGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pub.specification
          .groupGet(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtBrandListQueryKey() {
  return ['api', '/api/catalog_system/pvt/brand/list'] as const
}

export function getApiCatalogSystemPvtBrandListQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.brand.list.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtBrandListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.brand.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtBrandListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtBrandListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.brand.list.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiCatalogSystemPvtBrandPagedlistQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.brand.pagedlist.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtBrandPagedlistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.brand.pagedlist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.brand.pagedlist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtBrandPagedlistQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtBrandPagedlistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.brand.pagedlist.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtBrandBrandIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.brand>[0]>,
) {
  return ['api', '/api/catalog_system/pvt/brand/{brandId}', toValue(params)] as const
}

export function getApiCatalogSystemPvtBrandBrandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.brand>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtBrandBrandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .brand(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.brand>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.brand>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtBrandBrandIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPvtBrandBrandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .brand(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiCatalogSystemPvtCollectionSearchQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.collection.search.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtCollectionSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.collection.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.collection.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtCollectionSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtCollectionSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.collection.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.collection.search>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/collection/search/{searchTerms}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiCatalogSystemPvtCollectionSearchSearchTermsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.collection.search>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.collection
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.collection.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.catalog_system.pvt.collection.search>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtCollectionSearchSearchTermsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.collection
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtCommercialconditionListQueryKey() {
  return ['api', '/api/catalog_system/pvt/commercialcondition/list'] as const
}

export function getApiCatalogSystemPvtCommercialconditionListQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.commercialcondition.list.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtCommercialconditionListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.commercialcondition.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.commercialcondition.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtCommercialconditionListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtCommercialconditionListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.commercialcondition.list.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0]>,
) {
  return [
    'api',
    '/api/catalog_system/pvt/commercialcondition/{commercialConditionId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .commercialcondition(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.commercialcondition>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.commercialcondition>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtCommercialconditionCommercialConditionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .commercialcondition(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/products/GetIndexedInfo/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .GetIndexedInfo(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.GetIndexedInfo>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtProductsGetIndexedInfoProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .GetIndexedInfo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.products.GetProductAndSkuIds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<typeof client.api.catalog_system.pvt.products.GetProductAndSkuIds.get>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtProductsGetProductAndSkuIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.api.catalog_system.pvt.products.GetProductAndSkuIds.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtProductsProductgetProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products.productget>[0]>,
) {
  return [
    'api',
    '/api/catalog_system/pvt/products/productget/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtProductsProductgetProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products.productget>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtProductsProductgetProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .productget(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products.productget>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.productget>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtProductsProductgetProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPvtProductsProductgetProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productget(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/products/productgetbyrefid/{refId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.products
        .productgetbyrefid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.products.productgetbyrefid>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products.productgetbyrefid>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtProductsProductgetbyrefidRefIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.products
          .productgetbyrefid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products>[0]>,
) {
  return [
    'api',
    '/api/catalog_system/pvt/products/{productId}/specification',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtProductsProductIdSpecificationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .products(toValue(params))
        .specification.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.products>['specification']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtProductsProductIdSpecificationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .products(toValue(params))
          .specification.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products>[0]>) {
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
        .products(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogSystemPvtSaleschannelListQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.saleschannel.list.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtSaleschannelListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.saleschannel.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.saleschannel.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSaleschannelListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtSaleschannelListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.saleschannel.list.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogSystemPvtSellerListQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.seller.list.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtSellerListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.seller.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.seller.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSellerListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtSellerListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.seller.list.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSellerSellerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.seller>[0]>,
) {
  return ['api', '/api/catalog_system/pvt/seller/{sellerId}', toValue(params)] as const
}

export function getApiCatalogSystemPvtSellerSellerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.seller>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtSellerSellerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .seller(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.seller>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.seller>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSellerSellerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPvtSellerSellerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .seller(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSellersSellerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sellers>[0]>,
) {
  return ['api', '/api/catalog_system/pvt/sellers/{sellerId}', toValue(params)] as const
}

export function getApiCatalogSystemPvtSellersSellerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sellers>[0]>,
  options: Parameters<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtSellersSellerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .sellers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sellers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sellers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSellersSellerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPvtSellersSellerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .sellers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/complements/{parentSkuId}/{type}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .complements(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.sku.complements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.catalog_system.pvt.sku.complements>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkuComplementsParentSkuIdTypeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .complements(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitByProductId/{productId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitByProductId(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitByProductId>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkuStockkeepingunitByProductIdProductIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitByProductId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyalternateId/{alternateId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyalternateId(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyalternateId>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkuStockkeepingunitbyalternateIdAlternateIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyalternateId(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyean/{ean}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyean(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyean>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSystemPvtSkuStockkeepingunitbyeanEanQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyean(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitbyid/{skuId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitbyid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitbyid>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkuStockkeepingunitbyidSkuIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitbyid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/sku/stockkeepingunitidbyrefid/{refId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku
        .stockkeepingunitidbyrefid(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitidbyrefid>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkuStockkeepingunitidbyrefidRefIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku
          .stockkeepingunitidbyrefid(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getApiCatalogSystemPvtSkuStockkeepingunitidsQueryOptions(
  options: Parameters<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.sku.stockkeepingunitids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.catalog_system.pvt.sku.stockkeepingunitids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.sku.stockkeepingunitids.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryOptions(
  options: Parameters<
    typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
  >[0],
) {
  return {
    queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSystemPvtSkuStockkeepingunitidsbysaleschannelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.api.catalog_system.pvt.sku.stockkeepingunitidsbysaleschannel.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>>[0]
  >,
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
        .changenotification(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.changenotification>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0]
  >,
) {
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
        .changenotification(toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.skuseller.changenotification>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.skuseller.remove>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>[0]
  >,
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
        .remove(toValue(params))(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.skuseller.remove>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller.remove>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.skuseller>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.skuseller>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt
        .skuseller(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.catalog_system.pvt.skuseller>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.catalog_system.pvt.skuseller>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSkusellerSellerIdSellerSkuIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt
          .skuseller(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/specification/fieldValue/{fieldValueId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.specification
        .fieldValue(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.fieldValue>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.catalog_system.pvt.specification.fieldValue>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSpecificationFieldValueFieldValueIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .fieldValue(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0]
  >,
) {
  return [
    'api',
    '/api/catalog_system/pvt/specification/groupbycategory/{categoryId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.api.catalog_system.pvt.specification.groupbycategory>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.catalog_system.pvt.specification
        .groupbycategory(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.api.catalog_system.pvt.specification.groupbycategory>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSystemPvtSpecificationGroupbycategoryCategoryIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.catalog_system.pvt.specification
          .groupbycategory(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
