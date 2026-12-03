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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2CompaniesCompanyIdCodesCodeResourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['codes']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/codes/{codeResource}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdCodesCodeResourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['codes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CompaniesCompanyIdCodesCodeResourceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .codes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['codes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdCodesCodeResourceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CompaniesCompanyIdCodesCodeResourceQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .codes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/customfields/{category}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdCustomfieldsCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .customfields(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdCustomfieldsCategoryQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .customfields(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>) {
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
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/companies/{companyId}/employees/', toValue(params), keyArgs] as const
}

export function getV2CompaniesCompanyIdEmployeesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CompaniesCompanyIdEmployeesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CompaniesCompanyIdEmployeesEmployeeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['benefitSetup']['put']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/directDeposit',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .directDeposit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .directDeposit.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .earnings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .earnings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .earnings(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .earnings(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >[0]
  >,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .earnings(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .earnings(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >[0]
  >,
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
        .companies(toValue(params))
        .employees(toValue(params2))
        .earnings(toValue(params3))(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .localTaxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .localTaxes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.companies>['employees']
                >['localTaxes']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>[0]
  >,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .localTaxes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .localTaxes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>[0]
  >,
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
        .companies(toValue(params))
        .employees(toValue(params2))
        .localTaxes(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .paystatement.details(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .paystatement.details(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .paystatement.details(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .paystatement.details(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .paystatement.summary(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .paystatement.summary(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .paystatement.summary(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .paystatement.summary(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
) {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .employees(toValue(params2))
        .sensitivedata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .employees(toValue(params2))
          .sensitivedata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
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
        .companies(toValue(params))
        .employees(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.companies>['employees']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['sensitivedata']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.companies>['employees']
              >['sensitivedata']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
) {
  return ['v2', '/v2/companies/{companyId}/openapi', toValue(params)] as const
}

export function getV2CompaniesCompanyIdOpenapiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CompaniesCompanyIdOpenapiQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .companies(toValue(params))
        .openapi.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CompaniesCompanyIdOpenapiQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CompaniesCompanyIdOpenapiQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .companies(toValue(params))
          .openapi.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.weblinkstaging.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.weblinkstaging.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
