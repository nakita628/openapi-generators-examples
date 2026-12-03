import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2CompaniesCompanyIdCodesCodeResourceKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['codes']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/codes/{codeResource}', params, params2] as const
}

export function useGetV2CompaniesCompanyIdCodesCodeResource<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdCodesCodeResourceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).codes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdCodesCodeResource<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdCodesCodeResourceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['codes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).codes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdCustomfieldsCategoryKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['customfields']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/customfields/{category}', params, params2] as const
}

export function useGetV2CompaniesCompanyIdCustomfieldsCategory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdCustomfieldsCategoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .customfields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdCustomfieldsCategory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdCustomfieldsCategoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['customfields']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .customfields(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CompaniesCompanyIdEmployeesKey() {
  return ['v2', '/v2/companies/{companyId}/employees', 'POST'] as const
}

export function usePostV2CompaniesCompanyIdEmployees<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CompaniesCompanyIdEmployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesIndexKey(
  params: Parameters<typeof client.v2.companies>[0],
  options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/companies/{companyId}/employees/', params, keyArgs] as const
}

export function useGetV2CompaniesCompanyIdEmployeesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.companies>['employees']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['employees']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).employees.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdKey(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
) {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}', params, params2] as const
}

export function useGetV2CompaniesCompanyIdEmployeesEmployeeId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV2CompaniesCompanyIdEmployeesEmployeeIdKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}', 'PATCH'] as const
}

export function usePatchV2CompaniesCompanyIdEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2CompaniesCompanyIdEmployeesEmployeeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/additionalRates', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdAdditionalRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['additionalRates']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .additionalRates.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/benefitSetup', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdBenefitSetupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['benefitSetup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .benefitSetup.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .directDeposit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdDirectDeposit<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdDirectDepositKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['directDeposit']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .directDeposit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/earnings', 'PUT'] as const
}

export function usePutV2CompaniesCompanyIdEmployeesEmployeeIdEarnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdEarningsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.companies>['employees']>['earnings']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/earnings/{earningCode}/{startDate}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdEarningsEarningCodeStartDateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .earnings(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/emergencyContacts',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdEmergencyContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .emergencyContacts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/localTaxes', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/localTaxes/{taxCode}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.companies>['employees']>['localTaxes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2CompaniesCompanyIdEmployeesEmployeeIdLocalTaxesTaxCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .localTaxes(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxKey() {
  return [
    'v2',
    '/v2/companies/{companyId}/employees/{employeeId}/nonprimaryStateTax',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdNonprimaryStateTaxKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .nonprimaryStateTax.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYear<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.details(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['details']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementDetailsYearCheckDateKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.details(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.summary(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYear<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.summary(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.summary(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDate<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['paystatement']['summary']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdPaystatementSummaryYearCheckDateKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .paystatement.summary(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/primaryStateTax', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdPrimaryStateTaxKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['primaryStateTax']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .primaryStateTax.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataKey(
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

export function useGetV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .sensitivedata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedata<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .sensitivedata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataKey() {
  return ['v2', '/v2/companies/{companyId}/employees/{employeeId}/sensitivedata', 'PUT'] as const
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
>(
  params: Parameters<typeof client.v2.companies>[0],
  params2: Parameters<ReturnType<typeof client.v2.companies>['employees']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2CompaniesCompanyIdEmployeesEmployeeIdSensitivedataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.companies>['employees']>['sensitivedata']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2
          .companies(params)
          .employees(params2)
          .sensitivedata.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CompaniesCompanyIdOpenapiKey(
  params: Parameters<typeof client.v2.companies>[0],
) {
  return ['v2', '/v2/companies/{companyId}/openapi', params] as const
}

export function useGetV2CompaniesCompanyIdOpenapi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdOpenapiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CompaniesCompanyIdOpenapi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v2.companies>['openapi']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CompaniesCompanyIdOpenapiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.companies>['openapi']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.companies(params).openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2CredentialsSecretsKey() {
  return ['v2', '/v2/credentials/secrets', 'POST'] as const
}

export function usePostV2CredentialsSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.credentials.secrets.post>[0]
      options?: Parameters<typeof client.v2.credentials.secrets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2CredentialsSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.credentials.secrets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.credentials.secrets.post>[0]
        options?: Parameters<typeof client.v2.credentials.secrets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.credentials.secrets.post>[0]
            options?: Parameters<typeof client.v2.credentials.secrets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.credentials.secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesKey() {
  return ['v2', '/v2/weblinkstaging/companies/{companyId}/employees/newemployees', 'POST'] as const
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
>(
  params: Parameters<typeof client.v2.weblinkstaging.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WeblinkstagingCompaniesCompanyIdEmployeesNewemployeesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.weblinkstaging.companies>['employees']['newemployees']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v2.weblinkstaging
          .companies(params)
          .employees.newemployees.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
