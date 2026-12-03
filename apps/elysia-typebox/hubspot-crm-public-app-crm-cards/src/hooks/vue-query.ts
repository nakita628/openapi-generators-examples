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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmExtensionsCardsDev202609SampleResponseQueryKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/sample-response'] as const
}

export function getCrmExtensionsCardsDev202609SampleResponseQueryOptions(
  options?: Parameters<
    (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
  >[0],
) {
  return {
    queryKey: getCrmExtensionsCardsDev202609SampleResponseQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions['cards-dev']['2026-09'][
        'sample-response'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCardsDev202609SampleResponse<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCardsDev202609SampleResponseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.crm.extensions)['cards-dev']['2026-09']['sample-response']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmExtensionsCardsDev202609SampleResponseQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions['cards-dev']['2026-09'][
          'sample-response'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCrmExtensionsCardsDev202609AppIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
) {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}', toValue(params)] as const
}

export function getCrmExtensionsCardsDev202609AppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmExtensionsCardsDev202609AppIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCardsDev202609AppId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCardsDev202609AppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExtensionsCardsDev202609AppIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCrmExtensionsCardsDev202609AppIdMutationKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}', 'POST'] as const
}

export function getPostCrmExtensionsCardsDev202609AppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCardsDev202609AppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCardsDev202609AppId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>['post']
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
  const mutationDefaults = getPostCrmExtensionsCardsDev202609AppIdMutationOptions<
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

export function getPostCrmExtensionsCardsDev202609AppIdViewsMigrateMutationKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/views/migrate', 'POST'] as const
}

export function getPostCrmExtensionsCardsDev202609AppIdViewsMigrateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions)['cards-dev']['2026-09']
        >['views']['migrate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions)['cards-dev']['2026-09']
          >['views']['migrate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.crm.extensions)['cards-dev']['2026-09']
        >['views']['migrate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions)['cards-dev']['2026-09']
        >['views']['migrate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmExtensionsCardsDev202609AppIdViewsMigrateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))
        .views.migrate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmExtensionsCardsDev202609AppIdViewsMigrate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions)['cards-dev']['2026-09']
        >['views']['migrate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.crm.extensions)['cards-dev']['2026-09']
                >['views']['migrate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.crm.extensions)['cards-dev']['2026-09']
              >['views']['migrate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions)['cards-dev']['2026-09']
              >['views']['migrate']['post']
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
  const mutationDefaults = getPostCrmExtensionsCardsDev202609AppIdViewsMigrateMutationOptions<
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

export function getCrmExtensionsCardsDev202609AppIdCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
) {
  return [
    'crm',
    '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCrmExtensionsCardsDev202609AppIdCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCrmExtensionsCardsDev202609AppIdCardIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmExtensionsCardsDev202609AppIdCardId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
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
                  ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmExtensionsCardsDev202609AppIdCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmExtensionsCardsDev202609AppIdCardIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.extensions['cards-dev']
          ['2026-09'](toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCrmExtensionsCardsDev202609AppIdCardIdMutationKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}', 'DELETE'] as const
}

export function getDeleteCrmExtensionsCardsDev202609AppIdCardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmExtensionsCardsDev202609AppIdCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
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
  const mutationDefaults = getDeleteCrmExtensionsCardsDev202609AppIdCardIdMutationOptions<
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

export function getPatchCrmExtensionsCardsDev202609AppIdCardIdMutationKey() {
  return ['crm', '/crm/extensions/cards-dev/2026-09/{appId}/{cardId}', 'PATCH'] as const
}

export function getPatchCrmExtensionsCardsDev202609AppIdCardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmExtensionsCardsDev202609AppIdCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions['cards-dev']
        ['2026-09'](toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmExtensionsCardsDev202609AppIdCardId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.extensions)['cards-dev']['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.crm.extensions)['cards-dev']['2026-09']>
              >['patch']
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
  const mutationDefaults = getPatchCrmExtensionsCardsDev202609AppIdCardIdMutationOptions<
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
