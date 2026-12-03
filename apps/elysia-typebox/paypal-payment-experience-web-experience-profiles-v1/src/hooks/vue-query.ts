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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1PaymentExperienceWebProfilesQueryKey() {
  return ['v1', '/v1/payment-experience/web-profiles'] as const
}

export function getV1PaymentExperienceWebProfilesQueryOptions(
  options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0],
) {
  return {
    queryKey: getV1PaymentExperienceWebProfilesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['payment-experience']['web-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentExperienceWebProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentExperienceWebProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PaymentExperienceWebProfilesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['payment-experience']['web-profiles'].get({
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

export function getPostV1PaymentExperienceWebProfilesMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles', 'POST'] as const
}

export function getPostV1PaymentExperienceWebProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
      options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentExperienceWebProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']['web-profiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentExperienceWebProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[0]
            options: Parameters<(typeof client.v1)['payment-experience']['web-profiles']['post']>[1]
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
  const mutationDefaults = getPostV1PaymentExperienceWebProfilesMutationOptions<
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

export function getV1PaymentExperienceWebProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
) {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', toValue(params)] as const
}

export function getV1PaymentExperienceWebProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1PaymentExperienceWebProfilesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PaymentExperienceWebProfilesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PaymentExperienceWebProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PaymentExperienceWebProfilesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['payment-experience']
          ['web-profiles'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PUT'] as const
}

export function getPutV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['put']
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
  const mutationDefaults = getPutV1PaymentExperienceWebProfilesIdMutationOptions<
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

export function getDeleteV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'DELETE'] as const
}

export function getDeleteV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['delete']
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
  const mutationDefaults = getDeleteV1PaymentExperienceWebProfilesIdMutationOptions<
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

export function getPatchV1PaymentExperienceWebProfilesIdMutationKey() {
  return ['v1', '/v1/payment-experience/web-profiles/{id}', 'PATCH'] as const
}

export function getPatchV1PaymentExperienceWebProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1PaymentExperienceWebProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-experience']
        ['web-profiles'](toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1PaymentExperienceWebProfilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['payment-experience']['web-profiles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['payment-experience']['web-profiles']>['patch']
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
  const mutationDefaults = getPatchV1PaymentExperienceWebProfilesIdMutationOptions<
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
