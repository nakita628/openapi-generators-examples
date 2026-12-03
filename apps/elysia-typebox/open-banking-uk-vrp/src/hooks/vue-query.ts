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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
) {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', toValue(params)] as const
}

export function getDomesticVrpConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticVrpConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-vrp-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticVrpConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticVrpConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-vrp-consents'](toValue(params)).get({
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

export function getPutDomesticVrpConsentsConsentIdMutationKey() {
  return ['domestic-vrp-consents', '/domestic-vrp-consents/{ConsentId}', 'PUT'] as const
}

export function getPutDomesticVrpConsentsConsentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrp-consents']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>) {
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
      const { data, error } = await client['domestic-vrp-consents'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>) {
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
      const { data, error } = await client['domestic-vrp-consents'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>) {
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
      const { data, error } = await client['domestic-vrp-consents'](toValue(params)).patch(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>) {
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
      const { data, error } = await client['domestic-vrp-consents'](toValue(params))[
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrp-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
) {
  return ['domestic-vrps', '/domestic-vrps/{DomesticVRPId}', toValue(params)] as const
}

export function getDomesticVrpsDomesticVRPIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticVrpsDomesticVRPIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-vrps'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-vrps']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticVrpsDomesticVRPIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticVrpsDomesticVRPIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-vrps'](toValue(params)).get({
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

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
) {
  return [
    'domestic-vrps',
    '/domestic-vrps/{DomesticVRPId}/payment-details',
    toValue(params),
  ] as const
}

export function getDomesticVrpsDomesticVRPIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-vrps'](toValue(params))['payment-details'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-vrps']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-vrps']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticVrpsDomesticVRPIdPaymentDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-vrps'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
