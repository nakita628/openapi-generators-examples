import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccountVerificationKey() {
  return ['accountVerification'] as const
}

export function getAccountVerificationReportsCodeQueryKey(
  params: Parameters<typeof client.accountVerification.reports>[0],
) {
  return ['accountVerification', '/accountVerification/reports/{code}', params] as const
}

export function getAccountVerificationReportsCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.accountVerification.reports>[0],
  options?: Parameters<ReturnType<typeof client.accountVerification.reports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountVerificationReportsCodeQueryKey>
  >({
    queryKey: getAccountVerificationReportsCodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accountVerification
        .reports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountVerificationReportsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.accountVerification.reports>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accountVerification.reports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountVerificationReportsCodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.accountVerification.reports>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAccountVerificationReportsCodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAccountVerificationRoutes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.accountVerification.routes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountVerificationRoutesMutationOptions<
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
