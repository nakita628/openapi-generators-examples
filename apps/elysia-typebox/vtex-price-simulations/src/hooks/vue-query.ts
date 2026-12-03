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

export function getVKey() {
  return ['_v'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getPostVCustomPricesRulesMutationKey() {
  return ['_v', '/_v/custom-prices/rules', 'POST'] as const
}

export function getPostVCustomPricesRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[0]
      options: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVCustomPricesRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client._v['custom-prices'].rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVCustomPricesRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client._v)['custom-prices']['rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[0]
            options: Parameters<(typeof client._v)['custom-prices']['rules']['post']>[1]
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
  const mutationDefaults = getPostVCustomPricesRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVCustomPricesRulesPriceAssociationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>,
) {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', toValue(params)] as const
}

export function getVCustomPricesRulesPriceAssociationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>,
  options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVCustomPricesRulesPriceAssociationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client._v['custom-prices']
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVCustomPricesRulesPriceAssociationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVCustomPricesRulesPriceAssociationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVCustomPricesRulesPriceAssociationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client._v['custom-prices']
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutVCustomPricesRulesPriceAssociationIdMutationKey() {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', 'PUT'] as const
}

export function getPutVCustomPricesRulesPriceAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[0]
      options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVCustomPricesRulesPriceAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client._v['custom-prices']
        .rules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[0]
            options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['put']>[1]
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
  const mutationDefaults = getPutVCustomPricesRulesPriceAssociationIdMutationOptions<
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

export function getDeleteVCustomPricesRulesPriceAssociationIdMutationKey() {
  return ['_v', '/_v/custom-prices/rules/{priceAssociationId}', 'DELETE'] as const
}

export function getDeleteVCustomPricesRulesPriceAssociationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVCustomPricesRulesPriceAssociationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client._v['custom-prices']
        .rules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVCustomPricesRulesPriceAssociationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client._v)['custom-prices']['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']>[0]
            options: Parameters<
              ReturnType<(typeof client._v)['custom-prices']['rules']>['delete']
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
  const mutationDefaults = getDeleteVCustomPricesRulesPriceAssociationIdMutationOptions<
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

export function getVCustomPricesSessionSchemaQueryKey() {
  return ['_v', '/_v/custom-prices/session/schema'] as const
}

export function getVCustomPricesSessionSchemaQueryOptions(
  options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['get']>[0],
) {
  return {
    queryKey: getVCustomPricesSessionSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client._v['custom-prices'].session.schema.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVCustomPricesSessionSchema<
  TData = Extract<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVCustomPricesSessionSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVCustomPricesSessionSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client._v['custom-prices'].session.schema.get({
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

export function getPostVCustomPricesSessionSchemaMutationKey() {
  return ['_v', '/_v/custom-prices/session/schema', 'POST'] as const
}

export function getPostVCustomPricesSessionSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[0]
      options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVCustomPricesSessionSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client._v['custom-prices'].session.schema.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVCustomPricesSessionSchema<
  TError = Exclude<
    Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client._v)['custom-prices']['session']['schema']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[0]
            options: Parameters<(typeof client._v)['custom-prices']['session']['schema']['post']>[1]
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
  const mutationDefaults = getPostVCustomPricesSessionSchemaMutationOptions<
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

export function getPostSessionsIndexMutationKey() {
  return ['sessions', '/sessions/', 'POST'] as const
}

export function getPostSessionsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options: Parameters<typeof client.sessions.post>[1]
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
  const mutationDefaults = getPostSessionsIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
