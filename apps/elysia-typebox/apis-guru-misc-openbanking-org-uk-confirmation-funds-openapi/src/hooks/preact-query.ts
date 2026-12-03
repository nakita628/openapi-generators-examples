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

export function getFundsConfirmationConsentsKey() {
  return ['funds-confirmation-consents'] as const
}

export function getFundsConfirmationsKey() {
  return ['funds-confirmations'] as const
}

export function getPostFundsConfirmationConsentsMutationKey() {
  return ['funds-confirmation-consents', '/funds-confirmation-consents', 'POST'] as const
}

export function getPostFundsConfirmationConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['funds-confirmation-consents']['post']>[0]
      options: Parameters<(typeof client)['funds-confirmation-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFundsConfirmationConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['funds-confirmation-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFundsConfirmationConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['funds-confirmation-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['funds-confirmation-consents']['post']>[0]
          options: Parameters<(typeof client)['funds-confirmation-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFundsConfirmationConsentsMutationOptions<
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

export function getFundsConfirmationConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
) {
  return [
    'funds-confirmation-consents',
    '/funds-confirmation-consents/{ConsentId}',
    params,
  ] as const
}

export function getFundsConfirmationConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFundsConfirmationConsentsConsentIdQueryKey>
  >({
    queryKey: getFundsConfirmationConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['funds-confirmation-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFundsConfirmationConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFundsConfirmationConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFundsConfirmationConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFundsConfirmationConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFundsConfirmationConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFundsConfirmationConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFundsConfirmationConsentsConsentIdMutationKey() {
  return [
    'funds-confirmation-consents',
    '/funds-confirmation-consents/{ConsentId}',
    'DELETE',
  ] as const
}

export function getDeleteFundsConfirmationConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['funds-confirmation-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFundsConfirmationConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['funds-confirmation-consents'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFundsConfirmationConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['funds-confirmation-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>[0]
          options: Parameters<
            ReturnType<(typeof client)['funds-confirmation-consents']>['delete']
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
  const mutationDefaults = getDeleteFundsConfirmationConsentsConsentIdMutationOptions<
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

export function getPostFundsConfirmationsMutationKey() {
  return ['funds-confirmations', '/funds-confirmations', 'POST'] as const
}

export function getPostFundsConfirmationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['funds-confirmations']['post']>[0]
      options: Parameters<(typeof client)['funds-confirmations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFundsConfirmationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['funds-confirmations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFundsConfirmations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['funds-confirmations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['funds-confirmations']['post']>[0]
          options: Parameters<(typeof client)['funds-confirmations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFundsConfirmationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
