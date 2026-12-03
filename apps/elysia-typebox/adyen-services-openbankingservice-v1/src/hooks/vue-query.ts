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

export function getAccountVerificationKey() {
  return ['accountVerification'] as const
}

export function getAccountVerificationReportsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accountVerification.reports>[0]>,
) {
  return ['accountVerification', '/accountVerification/reports/{code}', toValue(params)] as const
}

export function getAccountVerificationReportsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accountVerification.reports>[0]>,
  options?: Parameters<ReturnType<typeof client.accountVerification.reports>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountVerificationReportsCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accountVerification
        .reports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountVerificationReportsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accountVerification.reports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountVerificationReportsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountVerification.reports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountVerificationReportsCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accountVerification
          .reports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountVerificationRoutesMutationKey() {
  return ['accountVerification', '/accountVerification/routes', 'POST'] as const
}

export function getPostAccountVerificationRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountVerification.routes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.accountVerification.routes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.accountVerification.routes.post>[0]
      options?: Parameters<typeof client.accountVerification.routes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerificationRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accountVerification.routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerificationRoutes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountVerification.routes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.accountVerification.routes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.accountVerification.routes.post>[0]
            options?: Parameters<typeof client.accountVerification.routes.post>[1]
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
  const mutationDefaults = getPostAccountVerificationRoutesMutationOptions<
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
