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

export function getDomesticVrpConsentsKey() {
  return ['domestic-vrp-consents'] as const
}

export function getDomesticVrpsKey() {
  return ['domestic-vrps'] as const
}

export function getPostDomesticVrpConsentsMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents', 'POST'] as const
}

export function getPostDomesticVrpConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-vrp-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-vrp-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrp-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticVrpConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-vrp-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-vrp-consents']['post']>[0]
          options: Parameters<(typeof client)['domestic-vrp-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticVrpConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomesticVrpConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
) {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', params] as const
}

export function getDomesticVrpConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
  >({
    queryKey: getDomesticVrpConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-vrp-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticVrpConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticVrpConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticVrpConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'PUT'] as const
}

export function getPutDomesticVrpConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['domestic-vrp-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[0]
      options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomesticVrpConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrp-consents'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[0]
          options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDomesticVrpConsentsConsentIdMutationOptions<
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

export function getDeleteDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'DELETE'] as const
}

export function getDeleteDomesticVrpConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['domestic-vrp-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomesticVrpConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrp-consents'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDomesticVrpConsentsConsentIdMutationOptions<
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

export function getPatchDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'PATCH'] as const
}

export function getPatchDomesticVrpConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['domestic-vrp-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[0]
      options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDomesticVrpConsentsConsentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrp-consents'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDomesticVrpConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[0]
          options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDomesticVrpConsentsConsentIdMutationOptions<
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

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationKey() {
  return [
    'domestic-vrp-consents',
    '/domestic-vrp-consents/{ConsentId}/funds-confirmation',
    'POST',
  ] as const
}

export function getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['domestic-vrp-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrp-consents'](params)[
        'funds-confirmation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticVrpConsentsConsentIdFundsConfirmation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['domestic-vrp-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['domestic-vrp-consents']>['funds-confirmation']['post']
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
  const mutationDefaults = getPostDomesticVrpConsentsConsentIdFundsConfirmationMutationOptions<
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

export function getPostDomesticVrpsMutationKey() {
  return ['domestic-vrps', '/domestic-vrps', 'POST'] as const
}

export function getPostDomesticVrpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-vrps']['post']>[0]
      options: Parameters<(typeof client)['domestic-vrps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticVrpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-vrps'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticVrps<
  TError = Exclude<Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-vrps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-vrps']['post']>[0]
          options: Parameters<(typeof client)['domestic-vrps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticVrpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomesticVrpsDomesticVRPIdQueryKey(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
) {
  return ['domestic-vrps', '/domestic-vrps/{DomesticVRPId}', params] as const
}

export function getDomesticVrpsDomesticVRPIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
  >({
    queryKey: getDomesticVrpsDomesticVRPIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-vrps'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticVrpsDomesticVRPId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticVrpsDomesticVRPIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpsDomesticVRPId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticVrpsDomesticVRPIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
) {
  return ['domestic-vrps', '/domestic-vrps/{DomesticVRPId}/payment-details', params] as const
}

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
  >({
    queryKey: getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-vrps'](params)['payment-details'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticVrpsDomesticVRPIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticVrpsDomesticVRPIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-vrps']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
