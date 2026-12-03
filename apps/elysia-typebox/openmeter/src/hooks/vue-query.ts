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

export function getApiV1AddonsQueryKey(options?: Parameters<typeof client.api.v1.addons.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/addons', keyArgs] as const
}

export function getApiV1AddonsQueryOptions(
  options?: Parameters<typeof client.api.v1.addons.get>[0],
) {
  return {
    queryKey: getApiV1AddonsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.addons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Addons<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.addons.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1AddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.addons.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AddonsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.addons.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AddonsMutationKey() {
  return ['api', '/api/v1/addons', 'POST'] as const
}

export function getPostApiV1AddonsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.addons.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.addons.post>[0]
      options?: Parameters<typeof client.api.v1.addons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Addons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.addons.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.addons.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.addons.post>[0]
            options?: Parameters<typeof client.api.v1.addons.post>[1]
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
  const mutationDefaults = getPostApiV1AddonsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AddonsAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/addons/{addonId}', toValue(params), keyArgs] as const
}

export function getApiV1AddonsAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AddonsAddonIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .addons(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AddonsAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AddonsAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.addons>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AddonsAddonIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .addons(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AddonsAddonIdMutationKey() {
  return ['api', '/api/v1/addons/{addonId}', 'PUT'] as const
}

export function getPutApiV1AddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.addons(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['put']>[1]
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
  const mutationDefaults = getPutApiV1AddonsAddonIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AddonsAddonIdMutationKey() {
  return ['api', '/api/v1/addons/{addonId}', 'DELETE'] as const
}

export function getDeleteApiV1AddonsAddonIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AddonsAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.addons(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AddonsAddonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AddonsAddonIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AddonsAddonIdArchiveMutationKey() {
  return ['api', '/api/v1/addons/{addonId}/archive', 'POST'] as const
}

export function getPostApiV1AddonsAddonIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AddonsAddonIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .addons(toValue(params))
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AddonsAddonIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['archive']['post']>[1]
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
  const mutationDefaults = getPostApiV1AddonsAddonIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AddonsAddonIdPublishMutationKey() {
  return ['api', '/api/v1/addons/{addonId}/publish', 'POST'] as const
}

export function getPostApiV1AddonsAddonIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AddonsAddonIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .addons(toValue(params))
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AddonsAddonIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.addons>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.addons>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.addons>['publish']['post']>[1]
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
  const mutationDefaults = getPostApiV1AddonsAddonIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AppsQueryKey(options?: Parameters<typeof client.api.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apps', keyArgs] as const
}

export function getApiV1AppsQueryOptions(options?: Parameters<typeof client.api.v1.apps.get>[0]) {
  return {
    queryKey: getApiV1AppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.apps.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedMutationKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/draft/synchronized', 'POST'] as const
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['draft']['synchronized']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['draft']['synchronized']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['draft']['synchronized']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['draft']['synchronized']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps['custom-invoicing'](
        toValue(params),
      ).draft.synchronized.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronized<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['draft']['synchronized']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.apps)['custom-invoicing']
                >['draft']['synchronized']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['draft']['synchronized']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['draft']['synchronized']['post']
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
  const mutationDefaults = getPostApiV1AppsCustomInvoicingInvoiceIdDraftSynchronizedMutationOptions<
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

export function getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedMutationKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/issuing/synchronized', 'POST'] as const
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1.apps)['custom-invoicing']
        >['issuing']['synchronized']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.v1.apps)['custom-invoicing']
          >['issuing']['synchronized']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.api.v1.apps)['custom-invoicing']
        >['issuing']['synchronized']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.api.v1.apps)['custom-invoicing']
        >['issuing']['synchronized']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps['custom-invoicing'](
        toValue(params),
      ).issuing.synchronized.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronized<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.v1.apps)['custom-invoicing']
        >['issuing']['synchronized']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.apps)['custom-invoicing']
                >['issuing']['synchronized']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['issuing']['synchronized']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['issuing']['synchronized']['post']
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
    getPostApiV1AppsCustomInvoicingInvoiceIdIssuingSynchronizedMutationOptions<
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

export function getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusMutationKey() {
  return ['api', '/api/v1/apps/custom-invoicing/{invoiceId}/payment/status', 'POST'] as const
}

export function getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps['custom-invoicing'](
        toValue(params),
      ).payment.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppsCustomInvoicingInvoiceIdPaymentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1.apps)['custom-invoicing']>['payment']['status']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1.apps)['custom-invoicing']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1.apps)['custom-invoicing']
                >['payment']['status']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['payment']['status']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.api.v1.apps)['custom-invoicing']
              >['payment']['status']['post']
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
  const mutationDefaults = getPostApiV1AppsCustomInvoicingInvoiceIdPaymentStatusMutationOptions<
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

export function getApiV1AppsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
) {
  return ['api', '/api/v1/apps/{id}', toValue(params)] as const
}

export function getApiV1AppsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AppsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AppsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AppsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AppsIdMutationKey() {
  return ['api', '/api/v1/apps/{id}', 'PUT'] as const
}

export function getPutApiV1AppsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apps>['put']>[1]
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
  const mutationDefaults = getPutApiV1AppsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AppsIdMutationKey() {
  return ['api', '/api/v1/apps/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AppsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AppsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AppsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apps>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AppsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1AppsIdStripeApiKeyMutationKey() {
  return ['api', '/api/v1/apps/{id}/stripe/api-key', 'PUT'] as const
}

export function getPutApiV1AppsIdStripeApiKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AppsIdStripeApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apps(toValue(params))
        .stripe['api-key'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AppsIdStripeApiKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apps>['stripe']['api-key']['put']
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
  const mutationDefaults = getPutApiV1AppsIdStripeApiKeyMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1AppsIdStripeWebhookMutationKey() {
  return ['api', '/api/v1/apps/{id}/stripe/webhook', 'POST'] as const
}

export function getPostApiV1AppsIdStripeWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AppsIdStripeWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apps(toValue(params))
        .stripe.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AppsIdStripeWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apps>['stripe']['webhook']['post']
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
  const mutationDefaults = getPostApiV1AppsIdStripeWebhookMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1BillingCustomersQueryKey(
  options?: Parameters<typeof client.api.v1.billing.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/customers', keyArgs] as const
}

export function getApiV1BillingCustomersQueryOptions(
  options?: Parameters<typeof client.api.v1.billing.customers.get>[0],
) {
  return {
    queryKey: getApiV1BillingCustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.customers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingCustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.billing.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BillingCustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing.customers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillingCustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/customers/{customerId}', toValue(params), keyArgs] as const
}

export function getApiV1BillingCustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillingCustomersCustomerIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingCustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillingCustomersCustomerIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BillingCustomersCustomerIdMutationKey() {
  return ['api', '/api/v1/billing/customers/{customerId}', 'PUT'] as const
}

export function getPutApiV1BillingCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BillingCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .customers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['put']>[1]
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
  const mutationDefaults = getPutApiV1BillingCustomersCustomerIdMutationOptions<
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

export function getDeleteApiV1BillingCustomersCustomerIdMutationKey() {
  return ['api', '/api/v1/billing/customers/{customerId}', 'DELETE'] as const
}

export function getDeleteApiV1BillingCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BillingCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .customers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BillingCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BillingCustomersCustomerIdMutationOptions<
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

export function getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesMutationKey() {
  return ['api', '/api/v1/billing/customers/{customerId}/invoices/pending-lines', 'POST'] as const
}

export function getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .customers(toValue(params))
        .invoices['pending-lines'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingCustomersCustomerIdInvoicesPendingLines<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['pending-lines']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.billing.customers
                >['invoices']['pending-lines']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.billing.customers
              >['invoices']['pending-lines']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.billing.customers
              >['invoices']['pending-lines']['post']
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
    getPostApiV1BillingCustomersCustomerIdInvoicesPendingLinesMutationOptions<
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

export function getPostApiV1BillingCustomersCustomerIdInvoicesSimulateMutationKey() {
  return ['api', '/api/v1/billing/customers/{customerId}/invoices/simulate', 'POST'] as const
}

export function getPostApiV1BillingCustomersCustomerIdInvoicesSimulateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingCustomersCustomerIdInvoicesSimulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .customers(toValue(params))
        .invoices.simulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingCustomersCustomerIdInvoicesSimulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.customers>['invoices']['simulate']['post']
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
  const mutationDefaults = getPostApiV1BillingCustomersCustomerIdInvoicesSimulateMutationOptions<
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

export function getApiV1BillingInvoicesQueryKey(
  options?: Parameters<typeof client.api.v1.billing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/invoices', keyArgs] as const
}

export function getApiV1BillingInvoicesQueryOptions(
  options?: Parameters<typeof client.api.v1.billing.invoices.get>[0],
) {
  return {
    queryKey: getApiV1BillingInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.billing.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BillingInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing.invoices.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1BillingInvoicesInvoiceMutationKey() {
  return ['api', '/api/v1/billing/invoices/invoice', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[0]
      options?: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing.invoices.invoice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoice<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.invoices.invoice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[0]
            options?: Parameters<typeof client.api.v1.billing.invoices.invoice.post>[1]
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceMutationOptions<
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

export function getApiV1BillingInvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/invoices/{invoiceId}', toValue(params), keyArgs] as const
}

export function getApiV1BillingInvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillingInvoicesInvoiceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingInvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillingInvoicesInvoiceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BillingInvoicesInvoiceIdMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}', 'PUT'] as const
}

export function getPutApiV1BillingInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BillingInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['put']>[1]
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
  const mutationDefaults = getPutApiV1BillingInvoicesInvoiceIdMutationOptions<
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

export function getDeleteApiV1BillingInvoicesInvoiceIdMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}', 'DELETE'] as const
}

export function getDeleteApiV1BillingInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BillingInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BillingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BillingInvoicesInvoiceIdMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdAdvanceMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/advance', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdAdvanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdAdvanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .advance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdAdvance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['advance']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdAdvanceMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdApproveMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/approve', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdApproveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['approve']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdApproveMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdRetryMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/retry', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['retry']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdRetryMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/snapshot-quantities', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        ['snapshot-quantities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdSnapshotQuantities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['snapshot-quantities']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdSnapshotQuantitiesMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/taxes/recalculate', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .taxes.recalculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdTaxesRecalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['taxes']['recalculate']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdTaxesRecalculateMutationOptions<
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

export function getPostApiV1BillingInvoicesInvoiceIdVoidMutationKey() {
  return ['api', '/api/v1/billing/invoices/{invoiceId}/void', 'POST'] as const
}

export function getPostApiV1BillingInvoicesInvoiceIdVoidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingInvoicesInvoiceIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .invoices(toValue(params))
        .void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingInvoicesInvoiceIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.billing.invoices>['void']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.billing.invoices>['void']['post']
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
  const mutationDefaults = getPostApiV1BillingInvoicesInvoiceIdVoidMutationOptions<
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

export function getApiV1BillingProfilesQueryKey(
  options?: Parameters<typeof client.api.v1.billing.profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/profiles', keyArgs] as const
}

export function getApiV1BillingProfilesQueryOptions(
  options?: Parameters<typeof client.api.v1.billing.profiles.get>[0],
) {
  return {
    queryKey: getApiV1BillingProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingProfiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.profiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.billing.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BillingProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing.profiles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1BillingProfilesMutationKey() {
  return ['api', '/api/v1/billing/profiles', 'POST'] as const
}

export function getPostApiV1BillingProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.billing.profiles.post>[0]
      options?: Parameters<typeof client.api.v1.billing.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BillingProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BillingProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.billing.profiles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.billing.profiles.post>[0]
            options?: Parameters<typeof client.api.v1.billing.profiles.post>[1]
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
  const mutationDefaults = getPostApiV1BillingProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BillingProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/profiles/{id}', toValue(params), keyArgs] as const
}

export function getApiV1BillingProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillingProfilesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.billing
        .profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillingProfilesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.billing
          .profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BillingProfilesIdMutationKey() {
  return ['api', '/api/v1/billing/profiles/{id}', 'PUT'] as const
}

export function getPutApiV1BillingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BillingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .profiles(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['put']>[1]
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
  const mutationDefaults = getPutApiV1BillingProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1BillingProfilesIdMutationKey() {
  return ['api', '/api/v1/billing/profiles/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BillingProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BillingProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.billing
        .profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BillingProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing.profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.billing.profiles>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BillingProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CustomersQueryKey(
  options?: Parameters<typeof client.api.v1.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers', keyArgs] as const
}

export function getApiV1CustomersQueryOptions(
  options?: Parameters<typeof client.api.v1.customers.get>[0],
) {
  return {
    queryKey: getApiV1CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Customers<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.customers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CustomersMutationKey() {
  return ['api', '/api/v1/customers', 'POST'] as const
}

export function getPostApiV1CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customers.post>[0]
      options?: Parameters<typeof client.api.v1.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customers.post>[0]
            options?: Parameters<typeof client.api.v1.customers.post>[1]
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
  const mutationDefaults = getPostApiV1CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomersCustomerIdOrKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers/{customerIdOrKey}', toValue(params), keyArgs] as const
}

export function getApiV1CustomersCustomerIdOrKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CustomersCustomerIdOrKeyMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}', 'PUT'] as const
}

export function getPutApiV1CustomersCustomerIdOrKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomersCustomerIdOrKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customers(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['put']>[1]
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
  const mutationDefaults = getPutApiV1CustomersCustomerIdOrKeyMutationOptions<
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

export function getDeleteApiV1CustomersCustomerIdOrKeyMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}', 'DELETE'] as const
}

export function getDeleteApiV1CustomersCustomerIdOrKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomersCustomerIdOrKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CustomersCustomerIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CustomersCustomerIdOrKeyMutationOptions<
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

export function getApiV1CustomersCustomerIdOrKeyAccessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
) {
  return ['api', '/api/v1/customers/{customerIdOrKey}/access', toValue(params)] as const
}

export function getApiV1CustomersCustomerIdOrKeyAccessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['access']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyAccessQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKeyAccess<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['access']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeyAccessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyAccessQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .access.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CustomersCustomerIdOrKeyAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps', toValue(params), keyArgs] as const
}

export function getApiV1CustomersCustomerIdOrKeyAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKeyApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeyAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .apps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CustomersCustomerIdOrKeyAppsMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps', 'PUT'] as const
}

export function getPutApiV1CustomersCustomerIdOrKeyAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomersCustomerIdOrKeyAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customers(toValue(params)).apps.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomersCustomerIdOrKeyApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['apps']['put']>[1]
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
  const mutationDefaults = getPutApiV1CustomersCustomerIdOrKeyAppsMutationOptions<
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

export function getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/apps/{appId}', 'DELETE'] as const
}

export function getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.customers>['apps']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .apps(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CustomersCustomerIdOrKeyAppsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.customers>['apps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.customers>['apps']>['delete']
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
  const mutationDefaults = getDeleteApiV1CustomersCustomerIdOrKeyAppsAppIdMutationOptions<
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

export function getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/customers/{customerIdOrKey}/entitlements/{featureKey}/value',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.customers>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.customers>['entitlements']
                >['value']['get']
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
                  ReturnType<typeof client.api.v1.customers>['entitlements']
                >['value']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.customers>['entitlements']>['value']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CustomersCustomerIdOrKeyEntitlementsFeatureKeyValueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .entitlements(toValue(params2))
          .value.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CustomersCustomerIdOrKeyStripeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
) {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe', toValue(params)] as const
}

export function getApiV1CustomersCustomerIdOrKeyStripeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyStripeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .stripe.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKeyStripe<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeyStripeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomersCustomerIdOrKeyStripeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .stripe.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CustomersCustomerIdOrKeyStripeMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe', 'PUT'] as const
}

export function getPutApiV1CustomersCustomerIdOrKeyStripeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomersCustomerIdOrKeyStripeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .stripe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomersCustomerIdOrKeyStripe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['put']>[1]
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
  const mutationDefaults = getPutApiV1CustomersCustomerIdOrKeyStripeMutationOptions<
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

export function getPostApiV1CustomersCustomerIdOrKeyStripePortalMutationKey() {
  return ['api', '/api/v1/customers/{customerIdOrKey}/stripe/portal', 'POST'] as const
}

export function getPostApiV1CustomersCustomerIdOrKeyStripePortalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomersCustomerIdOrKeyStripePortalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .stripe.portal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CustomersCustomerIdOrKeyStripePortal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.customers>['stripe']['portal']['post']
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
  const mutationDefaults = getPostApiV1CustomersCustomerIdOrKeyStripePortalMutationOptions<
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

export function getApiV1CustomersCustomerIdOrKeySubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/customers/{customerIdOrKey}/subscriptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1CustomersCustomerIdOrKeySubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1CustomersCustomerIdOrKeySubscriptionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customers(toValue(params))
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomersCustomerIdOrKeySubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomersCustomerIdOrKeySubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customers>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CustomersCustomerIdOrKeySubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customers(toValue(params))
          .subscriptions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DebugMetricsQueryKey() {
  return ['api', '/api/v1/debug/metrics'] as const
}

export function getApiV1DebugMetricsQueryOptions(
  options?: Parameters<typeof client.api.v1.debug.metrics.get>[0],
) {
  return {
    queryKey: getApiV1DebugMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.debug.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DebugMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.debug.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DebugMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.debug.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DebugMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.debug.metrics.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EntitlementsQueryKey(
  options?: Parameters<typeof client.api.v1.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/entitlements', keyArgs] as const
}

export function getApiV1EntitlementsQueryOptions(
  options?: Parameters<typeof client.api.v1.entitlements.get>[0],
) {
  return {
    queryKey: getApiV1EntitlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.entitlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Entitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.entitlements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.entitlements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EntitlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EntitlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.entitlements.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EntitlementsEntitlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.entitlements>[0]>,
) {
  return ['api', '/api/v1/entitlements/{entitlementId}', toValue(params)] as const
}

export function getApiV1EntitlementsEntitlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.entitlements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.entitlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EntitlementsEntitlementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .entitlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EntitlementsEntitlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.entitlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.entitlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EntitlementsEntitlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.entitlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EntitlementsEntitlementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .entitlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EventsQueryKey(options?: Parameters<typeof client.api.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/events', keyArgs] as const
}

export function getApiV1EventsQueryOptions(
  options?: Parameters<typeof client.api.v1.events.get>[0],
) {
  return {
    queryKey: getApiV1EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.events.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1EventsMutationKey() {
  return ['api', '/api/v1/events', 'POST'] as const
}

export function getPostApiV1EventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.events.post>[0]
      options?: Parameters<typeof client.api.v1.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Events<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.events.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.events.post>[0]
            options?: Parameters<typeof client.api.v1.events.post>[1]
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
  const mutationDefaults = getPostApiV1EventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FeaturesQueryKey(
  options?: Parameters<typeof client.api.v1.features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/features', keyArgs] as const
}

export function getApiV1FeaturesQueryOptions(
  options?: Parameters<typeof client.api.v1.features.get>[0],
) {
  return {
    queryKey: getApiV1FeaturesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Features<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.features.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1FeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1FeaturesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.features.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1FeaturesMutationKey() {
  return ['api', '/api/v1/features', 'POST'] as const
}

export function getPostApiV1FeaturesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.features.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.features.post>[0]
      options?: Parameters<typeof client.api.v1.features.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.features.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Features<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.features.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.features.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.features.post>[0]
            options?: Parameters<typeof client.api.v1.features.post>[1]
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
  const mutationDefaults = getPostApiV1FeaturesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FeaturesFeatureIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.features>[0]>,
) {
  return ['api', '/api/v1/features/{featureId}', toValue(params)] as const
}

export function getApiV1FeaturesFeatureIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.features>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.features>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1FeaturesFeatureIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .features(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1FeaturesFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.features>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FeaturesFeatureIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.features>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1FeaturesFeatureIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .features(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1FeaturesFeatureIdMutationKey() {
  return ['api', '/api/v1/features/{featureId}', 'DELETE'] as const
}

export function getDeleteApiV1FeaturesFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.features>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1FeaturesFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.features(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1FeaturesFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.features>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.features>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.features>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1FeaturesFeatureIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1GrantsQueryKey(options?: Parameters<typeof client.api.v1.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/grants', keyArgs] as const
}

export function getApiV1GrantsQueryOptions(
  options?: Parameters<typeof client.api.v1.grants.get>[0],
) {
  return {
    queryKey: getApiV1GrantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Grants<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.grants.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1GrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GrantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.grants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1GrantsGrantIdMutationKey() {
  return ['api', '/api/v1/grants/{grantId}', 'DELETE'] as const
}

export function getDeleteApiV1GrantsGrantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.grants>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GrantsGrantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.grants(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GrantsGrantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.grants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.grants>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.grants>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1GrantsGrantIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1InfoCurrenciesQueryKey() {
  return ['api', '/api/v1/info/currencies'] as const
}

export function getApiV1InfoCurrenciesQueryOptions(
  options?: Parameters<typeof client.api.v1.info.currencies.get>[0],
) {
  return {
    queryKey: getApiV1InfoCurrenciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.info.currencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InfoCurrencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.info.currencies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InfoCurrenciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.info.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1InfoCurrenciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.info.currencies.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1InfoProgressIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.info.progress>[0]>,
) {
  return ['api', '/api/v1/info/progress/{id}', toValue(params)] as const
}

export function getApiV1InfoProgressIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.info.progress>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.info.progress>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InfoProgressIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.info
        .progress(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InfoProgressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.info.progress>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.info.progress>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InfoProgressIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.info.progress>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InfoProgressIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.info
          .progress(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MarketplaceListingsQueryKey(
  options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/marketplace/listings', keyArgs] as const
}

export function getApiV1MarketplaceListingsQueryOptions(
  options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0],
) {
  return {
    queryKey: getApiV1MarketplaceListingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.marketplace.listings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MarketplaceListings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.marketplace.listings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MarketplaceListingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.marketplace.listings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MarketplaceListingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.marketplace.listings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MarketplaceListingsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
) {
  return ['api', '/api/v1/marketplace/listings/{type}', toValue(params)] as const
}

export function getApiV1MarketplaceListingsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.marketplace.listings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MarketplaceListingsTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.marketplace
        .listings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MarketplaceListingsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MarketplaceListingsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.marketplace.listings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MarketplaceListingsTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.marketplace
          .listings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1MarketplaceListingsTypeInstallMutationKey() {
  return ['api', '/api/v1/marketplace/listings/{type}/install', 'POST'] as const
}

export function getPostApiV1MarketplaceListingsTypeInstallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MarketplaceListingsTypeInstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.marketplace
        .listings(toValue(params))
        .install.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MarketplaceListingsTypeInstall<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['post']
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
  const mutationDefaults = getPostApiV1MarketplaceListingsTypeInstallMutationOptions<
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

export function getPostApiV1MarketplaceListingsTypeInstallApikeyMutationKey() {
  return ['api', '/api/v1/marketplace/listings/{type}/install/apikey', 'POST'] as const
}

export function getPostApiV1MarketplaceListingsTypeInstallApikeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MarketplaceListingsTypeInstallApikeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.marketplace
        .listings(toValue(params))
        .install.apikey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MarketplaceListingsTypeInstallApikey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.marketplace.listings>['install']['apikey']['post']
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
  const mutationDefaults = getPostApiV1MarketplaceListingsTypeInstallApikeyMutationOptions<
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

export function getApiV1MarketplaceListingsTypeInstallOauth2QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
) {
  return ['api', '/api/v1/marketplace/listings/{type}/install/oauth2', toValue(params)] as const
}

export function getApiV1MarketplaceListingsTypeInstallOauth2QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1MarketplaceListingsTypeInstallOauth2QueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.marketplace
        .listings(toValue(params))
        .install.oauth2.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MarketplaceListingsTypeInstallOauth2<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MarketplaceListingsTypeInstallOauth2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MarketplaceListingsTypeInstallOauth2QueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.marketplace
          .listings(toValue(params))
          .install.oauth2.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/marketplace/listings/{type}/install/oauth2/authorize',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.marketplace
        .listings(toValue(params))
        .install.oauth2.authorize.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MarketplaceListingsTypeInstallOauth2Authorize<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.marketplace.listings
        >['install']['oauth2']['authorize']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.marketplace.listings
        >['install']['oauth2']['authorize']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.marketplace.listings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.marketplace.listings
                >['install']['oauth2']['authorize']['get']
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
                  typeof client.api.v1.marketplace.listings
                >['install']['oauth2']['authorize']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.marketplace.listings>['install']['oauth2']['authorize']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1MarketplaceListingsTypeInstallOauth2AuthorizeQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.marketplace
          .listings(toValue(params))
          .install.oauth2.authorize.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MetersQueryKey(options?: Parameters<typeof client.api.v1.meters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters', keyArgs] as const
}

export function getApiV1MetersQueryOptions(
  options?: Parameters<typeof client.api.v1.meters.get>[0],
) {
  return {
    queryKey: getApiV1MetersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.meters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Meters<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.meters.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1MetersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.meters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.meters.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1MetersMutationKey() {
  return ['api', '/api/v1/meters', 'POST'] as const
}

export function getPostApiV1MetersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.meters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.meters.post>[0]
      options?: Parameters<typeof client.api.v1.meters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.meters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Meters<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.meters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.meters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.meters.post>[0]
            options?: Parameters<typeof client.api.v1.meters.post>[1]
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
  const mutationDefaults = getPostApiV1MetersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MetersMeterIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
) {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', toValue(params)] as const
}

export function getApiV1MetersMeterIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MetersMeterIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .meters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetersMeterIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetersMeterIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MetersMeterIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .meters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1MetersMeterIdOrSlugMutationKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', 'PUT'] as const
}

export function getPutApiV1MetersMeterIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MetersMeterIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.meters(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['put']>[1]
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
  const mutationDefaults = getPutApiV1MetersMeterIdOrSlugMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1MetersMeterIdOrSlugMutationKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}', 'DELETE'] as const
}

export function getDeleteApiV1MetersMeterIdOrSlugMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MetersMeterIdOrSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.meters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1MetersMeterIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1MetersMeterIdOrSlugMutationOptions<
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

export function getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/meters/{meterIdOrSlug}/group-by/{groupByKey}/values',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .meters(toValue(params))
        ['group-by'](toValue(params2))
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetersMeterIdOrSlugGroupByGroupByKeyValues<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.meters>['group-by']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.meters>['group-by']>['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1MetersMeterIdOrSlugGroupByGroupByKeyValuesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .meters(toValue(params))
          ['group-by'](toValue(params2))
          .values.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MetersMeterIdOrSlugQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters/{meterIdOrSlug}/query', toValue(params), keyArgs] as const
}

export function getApiV1MetersMeterIdOrSlugQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MetersMeterIdOrSlugQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .meters(toValue(params))
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetersMeterIdOrSlugQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetersMeterIdOrSlugQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MetersMeterIdOrSlugQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .meters(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1MetersMeterIdOrSlugQueryMutationKey() {
  return ['api', '/api/v1/meters/{meterIdOrSlug}/query', 'POST'] as const
}

export function getPostApiV1MetersMeterIdOrSlugQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetersMeterIdOrSlugQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.meters(toValue(params)).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MetersMeterIdOrSlugQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.meters>['query']['post']>[1]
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
  const mutationDefaults = getPostApiV1MetersMeterIdOrSlugQueryMutationOptions<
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

export function getApiV1MetersMeterIdOrSlugSubjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/meters/{meterIdOrSlug}/subjects', toValue(params), keyArgs] as const
}

export function getApiV1MetersMeterIdOrSlugSubjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MetersMeterIdOrSlugSubjectsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .meters(toValue(params))
        .subjects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetersMeterIdOrSlugSubjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.meters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.meters>['subjects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetersMeterIdOrSlugSubjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.meters>['subjects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MetersMeterIdOrSlugSubjectsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .meters(toValue(params))
          .subjects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1NotificationChannelsQueryKey(
  options?: Parameters<typeof client.api.v1.notification.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/channels', keyArgs] as const
}

export function getApiV1NotificationChannelsQueryOptions(
  options?: Parameters<typeof client.api.v1.notification.channels.get>[0],
) {
  return {
    queryKey: getApiV1NotificationChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.channels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NotificationChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification.channels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NotificationChannelsMutationKey() {
  return ['api', '/api/v1/notification/channels', 'POST'] as const
}

export function getPostApiV1NotificationChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.channels.post>[0]
      options?: Parameters<typeof client.api.v1.notification.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.channels.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.channels.post>[0]
            options?: Parameters<typeof client.api.v1.notification.channels.post>[1]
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
  const mutationDefaults = getPostApiV1NotificationChannelsMutationOptions<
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

export function getApiV1NotificationChannelsChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>,
) {
  return ['api', '/api/v1/notification/channels/{channelId}', toValue(params)] as const
}

export function getApiV1NotificationChannelsChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NotificationChannelsChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification
        .channels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationChannelsChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NotificationChannelsChannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification
          .channels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NotificationChannelsChannelIdMutationKey() {
  return ['api', '/api/v1/notification/channels/{channelId}', 'PUT'] as const
}

export function getPutApiV1NotificationChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NotificationChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .channels(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['put']>[1]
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
  const mutationDefaults = getPutApiV1NotificationChannelsChannelIdMutationOptions<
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

export function getDeleteApiV1NotificationChannelsChannelIdMutationKey() {
  return ['api', '/api/v1/notification/channels/{channelId}', 'DELETE'] as const
}

export function getDeleteApiV1NotificationChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NotificationChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .channels(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NotificationChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.channels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.channels>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.notification.channels>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.channels>['delete']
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
  const mutationDefaults = getDeleteApiV1NotificationChannelsChannelIdMutationOptions<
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

export function getApiV1NotificationEventsQueryKey(
  options?: Parameters<typeof client.api.v1.notification.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/events', keyArgs] as const
}

export function getApiV1NotificationEventsQueryOptions(
  options?: Parameters<typeof client.api.v1.notification.events.get>[0],
) {
  return {
    queryKey: getApiV1NotificationEventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.events.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.events.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NotificationEventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification.events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1NotificationEventsEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.events>[0]>,
) {
  return ['api', '/api/v1/notification/events/{eventId}', toValue(params)] as const
}

export function getApiV1NotificationEventsEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.events>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.notification.events>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NotificationEventsEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification
        .events(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationEventsEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.events>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationEventsEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notification.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NotificationEventsEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification
          .events(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NotificationEventsEventIdResendMutationKey() {
  return ['api', '/api/v1/notification/events/{eventId}/resend', 'POST'] as const
}

export function getPostApiV1NotificationEventsEventIdResendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.events>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.notification.events>['resend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationEventsEventIdResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .events(toValue(params))
        .resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationEventsEventIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.events>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.notification.events>['resend']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.notification.events>['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.events>['resend']['post']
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
  const mutationDefaults = getPostApiV1NotificationEventsEventIdResendMutationOptions<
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

export function getApiV1NotificationRulesQueryKey(
  options?: Parameters<typeof client.api.v1.notification.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/notification/rules', keyArgs] as const
}

export function getApiV1NotificationRulesQueryOptions(
  options?: Parameters<typeof client.api.v1.notification.rules.get>[0],
) {
  return {
    queryKey: getApiV1NotificationRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.rules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NotificationRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification.rules.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1NotificationRulesMutationKey() {
  return ['api', '/api/v1/notification/rules', 'POST'] as const
}

export function getPostApiV1NotificationRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.rules.post>[0]
      options?: Parameters<typeof client.api.v1.notification.rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.rules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.rules.post>[0]
            options?: Parameters<typeof client.api.v1.notification.rules.post>[1]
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
  const mutationDefaults = getPostApiV1NotificationRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NotificationRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
) {
  return ['api', '/api/v1/notification/rules/{ruleId}', toValue(params)] as const
}

export function getApiV1NotificationRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NotificationRulesRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NotificationRulesRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NotificationRulesRuleIdMutationKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}', 'PUT'] as const
}

export function getPutApiV1NotificationRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NotificationRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .rules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['put']>[1]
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
  const mutationDefaults = getPutApiV1NotificationRulesRuleIdMutationOptions<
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

export function getDeleteApiV1NotificationRulesRuleIdMutationKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteApiV1NotificationRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NotificationRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .rules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NotificationRulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NotificationRulesRuleIdMutationOptions<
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

export function getPostApiV1NotificationRulesRuleIdTestMutationKey() {
  return ['api', '/api/v1/notification/rules/{ruleId}/test', 'POST'] as const
}

export function getPostApiV1NotificationRulesRuleIdTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationRulesRuleIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .rules(toValue(params))
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationRulesRuleIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.notification.rules>['test']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.notification.rules>['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.notification.rules>['test']['post']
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
  const mutationDefaults = getPostApiV1NotificationRulesRuleIdTestMutationOptions<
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

export function getApiV1PlansQueryKey(options?: Parameters<typeof client.api.v1.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans', keyArgs] as const
}

export function getApiV1PlansQueryOptions(options?: Parameters<typeof client.api.v1.plans.get>[0]) {
  return {
    queryKey: getApiV1PlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Plans<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.plans.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1PlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.plans.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PlansMutationKey() {
  return ['api', '/api/v1/plans', 'POST'] as const
}

export function getPostApiV1PlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.plans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.plans.post>[0]
      options?: Parameters<typeof client.api.v1.plans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.plans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.plans.post>[0]
            options?: Parameters<typeof client.api.v1.plans.post>[1]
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
  const mutationDefaults = getPostApiV1PlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PlansPlanIdOrKeyNextMutationKey() {
  return ['api', '/api/v1/plans/{planIdOrKey}/next', 'POST'] as const
}

export function getPostApiV1PlansPlanIdOrKeyNextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PlansPlanIdOrKeyNextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).next.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PlansPlanIdOrKeyNext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['next']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['next']['post']>[1]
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
  const mutationDefaults = getPostApiV1PlansPlanIdOrKeyNextMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PlansPlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans/{planId}', toValue(params), keyArgs] as const
}

export function getApiV1PlansPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PlansPlanIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PlansPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PlansPlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PlansPlanIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PlansPlanIdMutationKey() {
  return ['api', '/api/v1/plans/{planId}', 'PUT'] as const
}

export function getPutApiV1PlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['put']>[1]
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
  const mutationDefaults = getPutApiV1PlansPlanIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PlansPlanIdMutationKey() {
  return ['api', '/api/v1/plans/{planId}', 'DELETE'] as const
}

export function getDeleteApiV1PlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1PlansPlanIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PlansPlanIdAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/plans/{planId}/addons', toValue(params), keyArgs] as const
}

export function getApiV1PlansPlanIdAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PlansPlanIdAddonsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .plans(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PlansPlanIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PlansPlanIdAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PlansPlanIdAddonsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .plans(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PlansPlanIdAddonsMutationKey() {
  return ['api', '/api/v1/plans/{planId}/addons', 'POST'] as const
}

export function getPostApiV1PlansPlanIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PlansPlanIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PlansPlanIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['addons']['post']>[1]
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
  const mutationDefaults = getPostApiV1PlansPlanIdAddonsMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PlansPlanIdAddonsPlanAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
) {
  return [
    'api',
    '/api/v1/plans/{planId}/addons/{planAddonId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1PlansPlanIdAddonsPlanAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PlansPlanIdAddonsPlanAddonIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .plans(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PlansPlanIdAddonsPlanAddonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PlansPlanIdAddonsPlanAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PlansPlanIdAddonsPlanAddonIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .plans(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PlansPlanIdAddonsPlanAddonIdMutationKey() {
  return ['api', '/api/v1/plans/{planId}/addons/{planAddonId}', 'PUT'] as const
}

export function getPutApiV1PlansPlanIdAddonsPlanAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PlansPlanIdAddonsPlanAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .plans(toValue(params))
        .addons(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['put']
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
  const mutationDefaults = getPutApiV1PlansPlanIdAddonsPlanAddonIdMutationOptions<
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

export function getDeleteApiV1PlansPlanIdAddonsPlanAddonIdMutationKey() {
  return ['api', '/api/v1/plans/{planId}/addons/{planAddonId}', 'DELETE'] as const
}

export function getDeleteApiV1PlansPlanIdAddonsPlanAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PlansPlanIdAddonsPlanAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .plans(toValue(params))
        .addons(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PlansPlanIdAddonsPlanAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.plans>['addons']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.plans>['addons']>['delete']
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
  const mutationDefaults = getDeleteApiV1PlansPlanIdAddonsPlanAddonIdMutationOptions<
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

export function getPostApiV1PlansPlanIdArchiveMutationKey() {
  return ['api', '/api/v1/plans/{planId}/archive', 'POST'] as const
}

export function getPostApiV1PlansPlanIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PlansPlanIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PlansPlanIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['archive']['post']>[1]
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
  const mutationDefaults = getPostApiV1PlansPlanIdArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1PlansPlanIdPublishMutationKey() {
  return ['api', '/api/v1/plans/{planId}/publish', 'POST'] as const
}

export function getPostApiV1PlansPlanIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PlansPlanIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.plans(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PlansPlanIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.plans>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.plans>['publish']['post']>[1]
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
  const mutationDefaults = getPostApiV1PlansPlanIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PortalMetersMeterSlugQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.portal.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/portal/meters/{meterSlug}/query', toValue(params), keyArgs] as const
}

export function getApiV1PortalMetersMeterSlugQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.portal.meters>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PortalMetersMeterSlugQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.portal
        .meters(toValue(params))
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PortalMetersMeterSlugQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.portal.meters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PortalMetersMeterSlugQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.portal.meters>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PortalMetersMeterSlugQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.portal
          .meters(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PortalTokensQueryKey(
  options?: Parameters<typeof client.api.v1.portal.tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/portal/tokens', keyArgs] as const
}

export function getApiV1PortalTokensQueryOptions(
  options?: Parameters<typeof client.api.v1.portal.tokens.get>[0],
) {
  return {
    queryKey: getApiV1PortalTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.portal.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PortalTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.portal.tokens.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PortalTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.portal.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PortalTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.portal.tokens.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PortalTokensMutationKey() {
  return ['api', '/api/v1/portal/tokens', 'POST'] as const
}

export function getPostApiV1PortalTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.portal.tokens.post>[0]
      options?: Parameters<typeof client.api.v1.portal.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PortalTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.portal.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PortalTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.portal.tokens.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.portal.tokens.post>[0]
            options?: Parameters<typeof client.api.v1.portal.tokens.post>[1]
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
  const mutationDefaults = getPostApiV1PortalTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PortalTokensInvalidateMutationKey() {
  return ['api', '/api/v1/portal/tokens/invalidate', 'POST'] as const
}

export function getPostApiV1PortalTokensInvalidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[0]
      options?: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PortalTokensInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.portal.tokens.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PortalTokensInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.portal.tokens.invalidate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[0]
            options?: Parameters<typeof client.api.v1.portal.tokens.invalidate.post>[1]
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
  const mutationDefaults = getPostApiV1PortalTokensInvalidateMutationOptions<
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

export function getPostApiV1StripeCheckoutSessionsMutationKey() {
  return ['api', '/api/v1/stripe/checkout/sessions', 'POST'] as const
}

export function getPostApiV1StripeCheckoutSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[0]
      options?: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1StripeCheckoutSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.stripe.checkout.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1StripeCheckoutSessions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.stripe.checkout.sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[0]
            options?: Parameters<typeof client.api.v1.stripe.checkout.sessions.post>[1]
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
  const mutationDefaults = getPostApiV1StripeCheckoutSessionsMutationOptions<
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

export function getApiV1SubjectsQueryKey() {
  return ['api', '/api/v1/subjects'] as const
}

export function getApiV1SubjectsQueryOptions(
  options?: Parameters<typeof client.api.v1.subjects.get>[0],
) {
  return {
    queryKey: getApiV1SubjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.subjects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Subjects<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.subjects.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SubjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.subjects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubjectsMutationKey() {
  return ['api', '/api/v1/subjects', 'POST'] as const
}

export function getPostApiV1SubjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.subjects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.subjects.post>[0]
      options?: Parameters<typeof client.api.v1.subjects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Subjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.subjects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.subjects.post>[0]
            options?: Parameters<typeof client.api.v1.subjects.post>[1]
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
  const mutationDefaults = getPostApiV1SubjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SubjectsSubjectIdOrKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
) {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}', toValue(params)] as const
}

export function getApiV1SubjectsSubjectIdOrKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subjects>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubjectsSubjectIdOrKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubjectsSubjectIdOrKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SubjectsSubjectIdOrKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyMutationKey() {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}', 'DELETE'] as const
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SubjectsSubjectIdOrKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subjects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SubjectsSubjectIdOrKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subjects>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SubjectsSubjectIdOrKeyMutationOptions<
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

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubjectsSubjectIdOrKeyEntitlementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKeyEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubjectsSubjectIdOrKeyEntitlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubjectsSubjectIdOrKeyEntitlementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsMutationKey() {
  return ['api', '/api/v1/subjects/{subjectIdOrKey}/entitlements', 'POST'] as const
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubjectsSubjectIdOrKeyEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subjects>['entitlements']['post']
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
  const mutationDefaults = getPostApiV1SubjectsSubjectIdOrKeyEntitlementsMutationOptions<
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

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .grants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['grants']['get']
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
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['grants']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .entitlements(toValue(params2))
          .grants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    'POST',
  ] as const
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['grants']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['grants']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['grants']['post']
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
    getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationOptions<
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

export function getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    'PUT',
  ] as const
}

export function getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .override.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['override']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['override']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subjects>['entitlements']
              >['override']['put']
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
    getPutApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationOptions<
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

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['value']['get']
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
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['value']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['value']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .entitlements(toValue(params2))
          .value.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .entitlements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdMutationKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['delete']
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
    getDeleteApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdMutationOptions<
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

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/history',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['history']['get']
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
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['history']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdHistoryQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subjects(toValue(params))
          .entitlements(toValue(params2))
          .history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetMutationKey() {
  return [
    'api',
    '/api/v1/subjects/{subjectIdOrKey}/entitlements/{entitlementId}/reset',
    'POST',
  ] as const
}

export function getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subjects(toValue(params))
        .entitlements(toValue(params2))
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subjects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subjects>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subjects>['entitlements']
                >['reset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subjects>['entitlements']>['reset']['post']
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
    getPostApiV1SubjectsSubjectIdOrKeyEntitlementsEntitlementIdResetMutationOptions<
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

export function getPostApiV1SubscriptionsMutationKey() {
  return ['api', '/api/v1/subscriptions', 'POST'] as const
}

export function getPostApiV1SubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.subscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.subscriptions.post>[1]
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
  const mutationDefaults = getPostApiV1SubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SubscriptionsSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{subscriptionId}', toValue(params), keyArgs] as const
}

export function getApiV1SubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubscriptionsSubscriptionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SubscriptionsSubscriptionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1SubscriptionsSubscriptionIdMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}', 'DELETE'] as const
}

export function getDeleteApiV1SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SubscriptionsSubscriptionIdMutationOptions<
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

export function getPatchApiV1SubscriptionsSubscriptionIdMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}', 'PATCH'] as const
}

export function getPatchApiV1SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1SubscriptionsSubscriptionIdMutationOptions<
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

export function getApiV1SubscriptionsSubscriptionIdAddonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
) {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/addons', toValue(params)] as const
}

export function getApiV1SubscriptionsSubscriptionIdAddonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubscriptionsSubscriptionIdAddonsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .addons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsSubscriptionIdAddons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsSubscriptionIdAddonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SubscriptionsSubscriptionIdAddonsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subscriptions(toValue(params))
          .addons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdAddonsMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/addons', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdAddonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdAddonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .addons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['addons']['post']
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
  const mutationDefaults = getPostApiV1SubscriptionsSubscriptionIdAddonsMutationOptions<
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

export function getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .addons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subscriptions(toValue(params))
          .addons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/addons/{subscriptionAddonId}',
    'PATCH',
  ] as const
}

export function getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .addons(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['addons']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.subscriptions>['addons']>['patch']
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
    getPatchApiV1SubscriptionsSubscriptionIdAddonsSubscriptionAddonIdMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdCancelMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/cancel', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['cancel']['post']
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
  const mutationDefaults = getPostApiV1SubscriptionsSubscriptionIdCancelMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdChangeMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/change', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdChangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .change.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdChange<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['change']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['change']['post']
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
  const mutationDefaults = getPostApiV1SubscriptionsSubscriptionIdChangeMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdMigrateMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/migrate', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdMigrateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdMigrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['migrate']['post']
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
  const mutationDefaults = getPostApiV1SubscriptionsSubscriptionIdMigrateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdRestoreMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/restore', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['restore']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['restore']['post']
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
  const mutationDefaults = getPostApiV1SubscriptionsSubscriptionIdRestoreMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationMutationKey() {
  return ['api', '/api/v1/subscriptions/{subscriptionId}/unschedule-cancelation', 'POST'] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        ['unschedule-cancelation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdUnscheduleCancelation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.subscriptions>['unschedule-cancelation']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdUnscheduleCancelationMutationOptions<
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

export function getApiV2CustomersCustomerIdOrKeyEntitlementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV2CustomersCustomerIdOrKeyEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2CustomersCustomerIdOrKeyEntitlementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CustomersCustomerIdOrKeyEntitlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2CustomersCustomerIdOrKeyEntitlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2CustomersCustomerIdOrKeyEntitlementsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .customers(toValue(params))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsMutationKey() {
  return ['api', '/api/v2/customers/{customerIdOrKey}/entitlements', 'POST'] as const
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2CustomersCustomerIdOrKeyEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.customers>['entitlements']['post']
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
  const mutationDefaults = getPostApiV2CustomersCustomerIdOrKeyEntitlementsMutationOptions<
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

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
) {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .customers(toValue(params))
          .entitlements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyMutationKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}',
    'DELETE',
  ] as const
}

export function getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['delete']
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
    getDeleteApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyMutationOptions<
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

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .grants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['grants']['get']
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
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['grants']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .customers(toValue(params))
          .entitlements(toValue(params2))
          .grants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/grants',
    'POST',
  ] as const
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['grants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['grants']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['grants']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['grants']['post']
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
    getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyGrantsMutationOptions<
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

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/history',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .history.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['history']['get']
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
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['history']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyHistoryQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .customers(toValue(params))
          .entitlements(toValue(params2))
          .history.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/override',
    'PUT',
  ] as const
}

export function getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .override.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverride<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['override']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['override']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['override']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['override']['put']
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
    getPutApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyOverrideMutationOptions<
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

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetMutationKey() {
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/reset',
    'POST',
  ] as const
}

export function getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['reset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v2.customers>['entitlements']
              >['reset']['post']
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
    getPostApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyResetMutationOptions<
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

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/customers/{customerIdOrKey}/entitlements/{entitlementIdOrFeatureKey}/value',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .customers(toValue(params))
        .entitlements(toValue(params2))
        .value.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.customers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.customers>['entitlements']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['value']['get']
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
                  ReturnType<typeof client.api.v2.customers>['entitlements']
                >['value']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v2.customers>['entitlements']>['value']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV2CustomersCustomerIdOrKeyEntitlementsEntitlementIdOrFeatureKeyValueQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .customers(toValue(params))
          .entitlements(toValue(params2))
          .value.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2EntitlementsQueryKey(
  options?: Parameters<typeof client.api.v2.entitlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/entitlements', keyArgs] as const
}

export function getApiV2EntitlementsQueryOptions(
  options?: Parameters<typeof client.api.v2.entitlements.get>[0],
) {
  return {
    queryKey: getApiV2EntitlementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.entitlements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Entitlements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.entitlements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.entitlements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.entitlements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.entitlements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EntitlementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.entitlements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EntitlementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.entitlements.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2EntitlementsEntitlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.entitlements>[0]>,
) {
  return ['api', '/api/v2/entitlements/{entitlementId}', toValue(params)] as const
}

export function getApiV2EntitlementsEntitlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.entitlements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.entitlements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EntitlementsEntitlementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .entitlements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EntitlementsEntitlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.entitlements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.entitlements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EntitlementsEntitlementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.entitlements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EntitlementsEntitlementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .entitlements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2EventsQueryKey(options?: Parameters<typeof client.api.v2.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/events', keyArgs] as const
}

export function getApiV2EventsQueryOptions(
  options?: Parameters<typeof client.api.v2.events.get>[0],
) {
  return {
    queryKey: getApiV2EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Events<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.events.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.events.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2GrantsQueryKey(options?: Parameters<typeof client.api.v2.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/grants', keyArgs] as const
}

export function getApiV2GrantsQueryOptions(
  options?: Parameters<typeof client.api.v2.grants.get>[0],
) {
  return {
    queryKey: getApiV2GrantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2Grants<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.grants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.grants.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2GrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GrantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.grants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
