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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['funds-confirmation-consents']>[0]>,
) {
  return [
    'funds-confirmation-consents',
    '/funds-confirmation-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getFundsConfirmationConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['funds-confirmation-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFundsConfirmationConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['funds-confirmation-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['funds-confirmation-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFundsConfirmationConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFundsConfirmationConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['funds-confirmation-consents'](toValue(params)).get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['funds-confirmation-consents']>[0]>) {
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
      const { data, error } = await client['funds-confirmation-consents'](toValue(params)).delete(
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['funds-confirmation-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['funds-confirmation-consents']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['funds-confirmation-consents']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['funds-confirmation-consents']>['delete']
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
      Extract<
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
        { mutationFn?: unknown }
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
