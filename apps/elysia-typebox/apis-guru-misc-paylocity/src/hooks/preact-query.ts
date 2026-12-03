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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2CompaniesCompanyIdCodesCodeResourceQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['codes']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/codes/{codeResource}', params, params2] as const
}

export function getV2CompaniesCompanyIdCodesCodeResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['codes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdCodesCodeResourceQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdCodesCodeResourceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .codes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdCodesCodeResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['codes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdCodesCodeResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdCodesCodeResourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdCodesCodeResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['codes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdCodesCodeResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdCodesCodeResourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/customfields/{category}', params, params2] as const
}

export function getV2CompaniesCompanyIdCustomfieldsCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .customfields(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdCustomfieldsCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdCustomfieldsCategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdCustomfieldsCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdCustomfieldsCategoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CompaniesCompanyIdEmployeesMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees', 'POST'] as const
}

export function getPostV2CompaniesCompanyIdEmployeesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CompaniesCompanyIdEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.companies(params).employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CompaniesCompanyIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CompaniesCompanyIdEmployeesMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesIndexQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/companies/{companyId}/employees/', params, keyArgs] as const
}

export function getV2CompaniesCompanyIdEmployeesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesIndexQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}', params, params2] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV2CompaniesCompanyIdEmployeesEmployeeIdMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}', 'PATCH'] as const
}

export function getPatchV2CompaniesCompanyIdEmployeesEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CompaniesCompanyIdEmployeesEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CompaniesCompanyIdEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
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
  const mutationDefaults = getPatchV2CompaniesCompanyIdEmployeesEmployeeIdMutationOptions<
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

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/additionalRates', 'PUT'] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .additionalRates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['additionalRates']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['additionalRates']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['additionalRates']['put']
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
    getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesMutationOptions<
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

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/benefitSetup', 'PUT'] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .benefitSetup.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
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
  const mutationDefaults = getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/directDeposit',
    params,
    params2,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .directDeposit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['directDeposit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['directDeposit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings',
    params,
    params2,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .earnings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/earnings', 'PUT'] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .earnings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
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
  const mutationDefaults = getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .earnings(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey
    >
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .earnings(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateMutationKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
    'DELETE',
  ] as const
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .earnings(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']
              >
            >['delete']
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
    getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsMutationKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/emergencyContacts',
    'PUT',
  ] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['emergencyContacts']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.companies>['employees']
          >['emergencyContacts']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['emergencyContacts']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['emergencyContacts']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .emergencyContacts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContacts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['emergencyContacts']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['emergencyContacts']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['emergencyContacts']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['emergencyContacts']['put']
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
    getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes',
    params,
    params2,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .localTaxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/localTaxes', 'POST'] as const
}

export function getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .localTaxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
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
  const mutationDefaults = getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .localTaxes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeMutationKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
    'DELETE',
  ] as const
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .localTaxes(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
            >['delete']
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
    getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeMutationOptions<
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

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxMutationKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/nonprimaryStateTax',
    'PUT',
  ] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['nonprimaryStateTax']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.companies>['employees']
          >['nonprimaryStateTax']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['nonprimaryStateTax']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['nonprimaryStateTax']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .nonprimaryStateTax.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTax<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['nonprimaryStateTax']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['nonprimaryStateTax']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['nonprimaryStateTax']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['nonprimaryStateTax']['put']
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
    getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/paystatement/details/{year}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .paystatement.details(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['paystatement']['details']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['paystatement']['details']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/paystatement/details/{year}/{checkDate}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['paystatement']['details']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey
    >
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .paystatement.details(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.companies>['employees']
                  >['paystatement']['details']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['details']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.companies>['employees']
                  >['paystatement']['details']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/paystatement/summary/{year}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .paystatement.summary(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['paystatement']['summary']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['paystatement']['summary']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/paystatement/summary/{year}/{checkDate}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['paystatement']['summary']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey
    >
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey(
      params,
      params2,
      params3,
      params4,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .paystatement.summary(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.companies>['employees']
                  >['paystatement']['summary']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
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
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['paystatement']['summary']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v2.companies>['employees']
                  >['paystatement']['summary']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/primaryStateTax', 'PUT'] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .primaryStateTax.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTax<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['primaryStateTax']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['primaryStateTax']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.companies>['employees']
            >['primaryStateTax']['put']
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
    getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxMutationOptions<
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

export function getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata',
    params,
    params2,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .sensitivedata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['sensitivedata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['sensitivedata']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataMutationKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata', 'PUT'] as const
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .companies(params)
        .employees(params2)
        .sensitivedata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['sensitivedata']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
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
    getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataMutationOptions<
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

export function getV2CompaniesCompanyIdOpenapiQueryKey(
  params: Parameters<typeof client.v2.companies>[0],
) {
  return ['v2', '/v2/companies/{companyId}/openapi', params] as const
}

export function getV2CompaniesCompanyIdOpenapiQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CompaniesCompanyIdOpenapiQueryKey>
  >({
    queryKey: getV2CompaniesCompanyIdOpenapiQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .companies(params)
        .openapi.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CompaniesCompanyIdOpenapi<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CompaniesCompanyIdOpenapiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CompaniesCompanyIdOpenapi<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CompaniesCompanyIdOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CompaniesCompanyIdOpenapiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CredentialsSecretsMutationKey() {
  return ['v2', '/v2/credentials/secrets', 'POST'] as const
}

export function getPostV2CredentialsSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.credentials.secrets.post>[0]
      options?: Parameters<typeof client.v2.credentials.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CredentialsSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.credentials.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CredentialsSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.credentials.secrets.post>[0]
          options?: Parameters<typeof client.v2.credentials.secrets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CredentialsSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesMutationKey() {
  return ['v2', '/v2/weblinkstaging/companies/{companyId}/employees/newemployees', 'POST'] as const
}

export function getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.weblinkstaging.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.weblinkstaging
        .companies(params)
        .employees.newemployees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployees<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.weblinkstaging.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.weblinkstaging.companies
              >['employees']['newemployees']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v2.weblinkstaging.companies
            >['employees']['newemployees']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.weblinkstaging.companies
            >['employees']['newemployees']['post']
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
    getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesMutationOptions<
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
