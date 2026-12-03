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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdQueryKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
) {
  return ['crm', '/crm/property-validations/2026-09/{objectTypeId}', params] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdQueryKey>
  >({
    queryKey: getCrmPropertyValidations202609ObjectTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPropertyValidations202609ObjectTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPropertyValidations202609ObjectTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm)['property-validations']['2026-09']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}',
    params,
    params2,
  ] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey>
  >({
    queryKey: getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPropertyValidations202609ObjectTypeIdPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPropertyValidations202609ObjectTypeIdPropertyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdPropertyNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
) {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    params,
    params2,
    params3,
  ] as const
}

export function getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey
    >
  >({
    queryKey: getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](params)(params2)
        ['rule-type'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationKey() {
  return [
    'crm',
    '/crm/property-validations/2026-09/{objectTypeId}/{propertyName}/rule-type/{ruleType}',
    'PUT',
  ] as const
}

export function getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm)['property-validations']['2026-09']>
            >['rule-type']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm['property-validations']
        ['2026-09'](params)(params2)
        ['rule-type'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm)['property-validations']['2026-09']>
          >['rule-type']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm)['property-validations']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm)['property-validations']['2026-09']>>['rule-type']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm)['property-validations']['2026-09']>
                >['rule-type']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm)['property-validations']['2026-09']>
              >['rule-type']
            >['put']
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
  const mutationDefaults =
    getPutCrmPropertyValidations202609ObjectTypeIdPropertyNameRuleTypeRuleTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
