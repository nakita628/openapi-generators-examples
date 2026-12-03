import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getStoresKey() {
  return ['stores'] as const
}

export function getTerminalsKey() {
  return ['terminals'] as const
}

export function getGetCompaniesKey(options?: Parameters<typeof client.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies', keyArgs] as const
}

export function useGetCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdKey(params: Parameters<typeof client.companies>[0]) {
  return ['companies', '/companies/{companyId}', params] as const
}

export function useGetCompaniesCompanyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdAndroidAppsKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/androidApps', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdAndroidApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).androidApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdAndroidApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).androidApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdAndroidAppsKey() {
  return ['companies', '/companies/{companyId}/androidApps', 'POST'] as const
}

export function usePostCompaniesCompanyIdAndroidApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdAndroidAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .androidApps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdAndroidAppsIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
) {
  return ['companies', '/companies/{companyId}/androidApps/{id}', params, params2] as const
}

export function useGetCompaniesCompanyIdAndroidAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidAppsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .androidApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdAndroidAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidAppsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .androidApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdAndroidAppsIdKey() {
  return ['companies', '/companies/{companyId}/androidApps/{id}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdAndroidAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdAndroidAppsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .androidApps(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdAndroidCertificatesKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/androidCertificates', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdAndroidCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .androidCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdAndroidCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdAndroidCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .androidCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdAndroidCertificatesKey() {
  return ['companies', '/companies/{companyId}/androidCertificates', 'POST'] as const
}

export function usePostCompaniesCompanyIdAndroidCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdAndroidCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['androidCertificates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .androidCertificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdApiCredentialsKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/apiCredentials', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).apiCredentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).apiCredentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdApiCredentialsKey() {
  return ['companies', '/companies/{companyId}/apiCredentials', 'POST'] as const
}

export function usePostCompaniesCompanyIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdApiCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdApiCredentialsApiCredentialIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}',
    params,
    params2,
  ] as const
}

export function useGetCompaniesCompanyIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdKey() {
  return ['companies', '/companies/{companyId}/apiCredentials/{apiCredentialId}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    params,
    params2,
  ] as const
}

export function useGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    'POST',
  ] as const
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['allowedOrigins']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['allowedOrigins']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['allowedOrigins']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['allowedOrigins']['post']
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
                ReturnType<typeof client.companies>['apiCredentials']
              >['allowedOrigins']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['allowedOrigins']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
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
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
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
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    'DELETE',
  ] as const
}

export function useDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
                ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey',
    'POST',
  ] as const
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateApiKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateApiKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateApiKey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateApiKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateApiKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateApiKey']['post']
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
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateApiKey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateApiKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .generateApiKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateClientKey',
    'POST',
  ] as const
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateClientKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateClientKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateClientKey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateClientKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateClientKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateClientKey']['post']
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
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateClientKey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateClientKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .apiCredentials(params2)
          .generateClientKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdBillingEntitiesKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/billingEntities', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdBillingEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdBillingEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).billingEntities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdBillingEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdBillingEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).billingEntities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdMerchantsKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/merchants', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdMerchants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdMerchantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdMerchants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdMerchantsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdShippingLocationsKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/shippingLocations', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdShippingLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).shippingLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdShippingLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).shippingLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdShippingLocationsKey() {
  return ['companies', '/companies/{companyId}/shippingLocations', 'POST'] as const
}

export function usePostCompaniesCompanyIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdShippingLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['shippingLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .shippingLocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalActionsKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalActions', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdTerminalActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalActions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalActionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalActions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalActionsActionIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/terminalActions/{actionId}',
    params,
    params2,
  ] as const
}

export function useGetCompaniesCompanyIdTerminalActionsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalActionsActionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalActions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalActionsActionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalActionsActionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalActions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalLogosKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalLogos', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdTerminalLogosKey() {
  return ['companies', '/companies/{companyId}/terminalLogos', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdTerminalLogosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[0]
            options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalLogos.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalModelsKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/terminalModels', params] as const
}

export function useGetCompaniesCompanyIdTerminalModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalModels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalModels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalOrdersKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalOrders', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalOrdersKey() {
  return ['companies', '/companies/{companyId}/terminalOrders', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalOrdersOrderIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
) {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}', params, params2] as const
}

export function useGetCompaniesCompanyIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdTerminalOrdersOrderIdKey() {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdTerminalOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalOrders(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelKey() {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}/cancel', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalOrders(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalProductsKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalProducts', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdTerminalProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalSettingsKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/terminalSettings', params] as const
}

export function useGetCompaniesCompanyIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdTerminalSettingsKey() {
  return ['companies', '/companies/{companyId}/terminalSettings', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdTerminalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['terminalSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdUsersKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/users', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdUsersKey() {
  return ['companies', '/companies/{companyId}/users', 'POST'] as const
}

export function usePostCompaniesCompanyIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdUsersUserIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
) {
  return ['companies', '/companies/{companyId}/users/{userId}', params, params2] as const
}

export function useGetCompaniesCompanyIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdUsersUserIdKey() {
  return ['companies', '/companies/{companyId}/users/{userId}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['users']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .users(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdWebhooksKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/webhooks', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdWebhooksKey() {
  return ['companies', '/companies/{companyId}/webhooks', 'POST'] as const
}

export function usePostCompaniesCompanyIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.companies(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdWebhooksWebhookIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', params, params2] as const
}

export function useGetCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompaniesCompanyIdWebhooksWebhookIdKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompaniesCompanyIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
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
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdWebhooksWebhookIdKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}/generateHmac', 'POST'] as const
}

export function usePostCompaniesCompanyIdWebhooksWebhookIdGenerateHmac<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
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
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .webhooks(params2)
          .generateHmac.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdWebhooksWebhookIdTestKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}/test', 'POST'] as const
}

export function usePostCompaniesCompanyIdWebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdWebhooksWebhookIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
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
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .webhooks(params2)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeKey() {
  return ['me', '/me'] as const
}

export function useGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeAllowedOriginsKey() {
  return ['me', '/me/allowedOrigins'] as const
}

export function useGetMeAllowedOrigins<
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.allowedOrigins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeAllowedOriginsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeAllowedOrigins<
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.me.allowedOrigins.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeAllowedOriginsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMeAllowedOriginsKey() {
  return ['me', '/me/allowedOrigins', 'POST'] as const
}

export function usePostMeAllowedOrigins<
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.me.allowedOrigins.post>[0]
      options?: Parameters<typeof client.me.allowedOrigins.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeAllowedOriginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.me.allowedOrigins.post>[0]
        options?: Parameters<typeof client.me.allowedOrigins.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.allowedOrigins.post>[0]
            options?: Parameters<typeof client.me.allowedOrigins.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.allowedOrigins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMeAllowedOriginsOriginIdKey(
  params: Parameters<typeof client.me.allowedOrigins>[0],
) {
  return ['me', '/me/allowedOrigins/{originId}', params] as const
}

export function useGetMeAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeAllowedOriginsOriginIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.allowedOrigins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMeAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMeAllowedOriginsOriginIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.me.allowedOrigins(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMeAllowedOriginsOriginIdKey() {
  return ['me', '/me/allowedOrigins/{originId}', 'DELETE'] as const
}

export function useDeleteMeAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMeAllowedOriginsOriginIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.allowedOrigins(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeGenerateClientKeyKey() {
  return ['me', '/me/generateClientKey', 'POST'] as const
}

export function usePostMeGenerateClientKey<
  TError = Exclude<Awaited<ReturnType<typeof client.me.generateClientKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.generateClientKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.me.generateClientKey.post>[0]
      options?: Parameters<typeof client.me.generateClientKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeGenerateClientKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.me.generateClientKey.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.me.generateClientKey.post>[0]
        options?: Parameters<typeof client.me.generateClientKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.me.generateClientKey.post>[0]
            options?: Parameters<typeof client.me.generateClientKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.generateClientKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsKey(options?: Parameters<typeof client.merchants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants', keyArgs] as const
}

export function useGetMerchants<
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.merchants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchants<
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.merchants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsKey() {
  return ['merchants', '/merchants', 'POST'] as const
}

export function usePostMerchants<
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.merchants.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.merchants.post>[0]
      options?: Parameters<typeof client.merchants.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.merchants.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.merchants.post>[0]
        options?: Parameters<typeof client.merchants.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.merchants.post>[0]
            options?: Parameters<typeof client.merchants.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdKey(params: Parameters<typeof client.merchants>[0]) {
  return ['merchants', '/merchants/{merchantId}', params] as const
}

export function useGetMerchantsMerchantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdActivateKey() {
  return ['merchants', '/merchants/{merchantId}/activate', 'POST'] as const
}

export function usePostMerchantsMerchantIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchants(params).activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdApiCredentialsKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/apiCredentials', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).apiCredentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).apiCredentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdApiCredentialsKey() {
  return ['merchants', '/merchants/{merchantId}/apiCredentials', 'POST'] as const
}

export function usePostMerchantsMerchantIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdApiCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdApiCredentialsApiCredentialIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdKey() {
  return ['merchants', '/merchants/{merchantId}/apiCredentials/{apiCredentialId}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['allowedOrigins']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['allowedOrigins']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['allowedOrigins']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['allowedOrigins']['post']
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
                ReturnType<typeof client.merchants>['apiCredentials']
              >['allowedOrigins']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['allowedOrigins']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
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
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey(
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
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    'DELETE',
  ] as const
}

export function useDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
                ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .allowedOrigins(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateApiKey',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateApiKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateApiKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateApiKey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateApiKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateApiKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateApiKey']['post']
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
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateApiKey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateApiKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .generateApiKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateClientKey',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateClientKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateClientKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateClientKey']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateClientKey']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateClientKey']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateClientKey']['post']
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
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateClientKey']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateClientKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .apiCredentials(params2)
          .generateClientKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdBillingEntitiesKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/billingEntities', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdBillingEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdBillingEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).billingEntities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdBillingEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdBillingEntitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).billingEntities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPaymentMethodSettingsKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/paymentMethodSettings', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdPaymentMethodSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPaymentMethodSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdPaymentMethodSettingsKey() {
  return ['merchants', '/merchants/{merchantId}/paymentMethodSettings', 'POST'] as const
}

export function usePostMerchantsMerchantIdPaymentMethodSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdPaymentMethodSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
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
              ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/addApplePayDomains',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['addApplePayDomains']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['addApplePayDomains']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['addApplePayDomains']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['addApplePayDomains']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['addApplePayDomains']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['addApplePayDomains']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['addApplePayDomains']['post']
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
                ReturnType<typeof client.merchants>['paymentMethodSettings']
              >['addApplePayDomains']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['paymentMethodSettings']
              >['addApplePayDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .addApplePayDomains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/getApplePayDomains',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['getApplePayDomains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.merchants>['paymentMethodSettings']
      >['getApplePayDomains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsKey(
            params,
            params2,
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
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['getApplePayDomains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .getApplePayDomains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['getApplePayDomains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.merchants>['paymentMethodSettings']
      >['getApplePayDomains']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsKey(
            params,
            params2,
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
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['getApplePayDomains']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .paymentMethodSettings(params2)
          .getApplePayDomains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPayoutSettingsKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/payoutSettings', params] as const
}

export function useGetMerchantsMerchantIdPayoutSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPayoutSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).payoutSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPayoutSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPayoutSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).payoutSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdPayoutSettingsKey() {
  return ['merchants', '/merchants/{merchantId}/payoutSettings', 'POST'] as const
}

export function usePostMerchantsMerchantIdPayoutSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdPayoutSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .payoutSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .payoutSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .payoutSettings(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    'DELETE',
  ] as const
}

export function useDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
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
              ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .payoutSettings(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .payoutSettings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdShippingLocationsKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/shippingLocations', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdShippingLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).shippingLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdShippingLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).shippingLocations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdShippingLocationsKey() {
  return ['merchants', '/merchants/{merchantId}/shippingLocations', 'POST'] as const
}

export function usePostMerchantsMerchantIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdShippingLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['shippingLocations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .shippingLocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdSplitConfigurationsKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/splitConfigurations', params] as const
}

export function useGetMerchantsMerchantIdSplitConfigurations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdSplitConfigurationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdSplitConfigurations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdSplitConfigurationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdSplitConfigurationsKey() {
  return ['merchants', '/merchants/{merchantId}/splitConfigurations', 'POST'] as const
}

export function usePostMerchantsMerchantIdSplitConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdSplitConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['splitConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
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
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'DELETE',
  ] as const
}

export function useDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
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
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
    'DELETE',
  ] as const
}

export function useDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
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
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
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
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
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
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .rules(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['patch']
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
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .rules(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}/splitLogic/{splitLogicId}',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['splitLogic']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
    >['splitLogic']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['splitLogic']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['splitLogic']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['splitLogic']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['splitLogic']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['splitLogic']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['splitLogic']
          >['patch']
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
                ReturnType<
                  ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
                >['splitLogic']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
                >['splitLogic']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .splitConfigurations(params2)
          .rules(params3)
          .splitLogic(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdStoresKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/stores', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdStoresKey() {
  return ['merchants', '/merchants/{merchantId}/stores', 'POST'] as const
}

export function usePostMerchantsMerchantIdStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchants(params).stores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdStoresReferenceTerminalLogosKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalLogos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetMerchantsMerchantIdStoresReferenceTerminalLogos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresReferenceTerminalLogosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdStoresReferenceTerminalLogos<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresReferenceTerminalLogosKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalLogosKey() {
  return ['merchants', '/merchants/{merchantId}/stores/{reference}/terminalLogos', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdStoresReferenceTerminalLogos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdStoresReferenceTerminalLogosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalLogos.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdStoresReferenceTerminalSettingsKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalSettings',
    params,
    params2,
  ] as const
}

export function useGetMerchantsMerchantIdStoresReferenceTerminalSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresReferenceTerminalSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdStoresReferenceTerminalSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresReferenceTerminalSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalSettings',
    'PATCH',
  ] as const
}

export function usePatchMerchantsMerchantIdStoresReferenceTerminalSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .terminalSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdStoresStoreIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/stores/{storeId}', params, params2] as const
}

export function useGetMerchantsMerchantIdStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresStoreIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).stores(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdStoresStoreIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).stores(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdStoresStoreIdKey() {
  return ['merchants', '/merchants/{merchantId}/stores/{storeId}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdStoresStoreId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .stores(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalLogosKey(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalLogos', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdTerminalLogosKey() {
  return ['merchants', '/merchants/{merchantId}/terminalLogos', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdTerminalLogosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[0]
            options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalLogos.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalModelsKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalModels', params] as const
}

export function useGetMerchantsMerchantIdTerminalModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalModels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalModels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalOrdersKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalOrders', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalOrdersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalOrders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalOrdersKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalOrdersOrderIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}', params, params2] as const
}

export function useGetMerchantsMerchantIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .terminalOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalOrdersOrderIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .terminalOrders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdTerminalOrdersOrderIdKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdTerminalOrdersOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalOrders(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}/cancel', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalOrders(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalProductsKey(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalProducts', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdTerminalProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalProducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalSettingsKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalSettings', params] as const
}

export function useGetMerchantsMerchantIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdTerminalSettingsKey() {
  return ['merchants', '/merchants/{merchantId}/terminalSettings', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdTerminalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['terminalSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdUsersKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/users', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdUsersKey() {
  return ['merchants', '/merchants/{merchantId}/users', 'POST'] as const
}

export function usePostMerchantsMerchantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchants(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdUsersUserIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/users/{userId}', params, params2] as const
}

export function useGetMerchantsMerchantIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdUsersUserIdKey() {
  return ['merchants', '/merchants/{merchantId}/users/{userId}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['users']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .users(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdWebhooksKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/webhooks', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdWebhooksKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks', 'POST'] as const
}

export function usePostMerchantsMerchantIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.merchants(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdWebhooksWebhookIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', params, params2] as const
}

export function useGetMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdWebhooksWebhookIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).webhooks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdWebhooksWebhookIdKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantsMerchantIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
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
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdWebhooksWebhookIdKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .webhooks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}/generateHmac', 'POST'] as const
}

export function usePostMerchantsMerchantIdWebhooksWebhookIdGenerateHmac<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .webhooks(params2)
          .generateHmac.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdWebhooksWebhookIdTestKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}/test', 'POST'] as const
}

export function usePostMerchantsMerchantIdWebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdWebhooksWebhookIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .webhooks(params2)
          .test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoresKey(options?: Parameters<typeof client.stores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores', keyArgs] as const
}

export function useGetStores<
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStores<
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoresKey() {
  return ['stores', '/stores', 'POST'] as const
}

export function usePostStores<
  TError = Exclude<Awaited<ReturnType<typeof client.stores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.stores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stores.post>[0]
      options?: Parameters<typeof client.stores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.stores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stores.post>[0]
        options?: Parameters<typeof client.stores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stores.post>[0]
            options?: Parameters<typeof client.stores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoresStoreIdKey(params: Parameters<typeof client.stores>[0]) {
  return ['stores', '/stores/{storeId}', params] as const
}

export function useGetStoresStoreId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoresStoreId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchStoresStoreIdKey() {
  return ['stores', '/stores/{storeId}', 'PATCH'] as const
}

export function usePatchStoresStoreId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stores>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stores>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stores>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.stores>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stores(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoresStoreIdTerminalLogosKey(
  params: Parameters<typeof client.stores>[0],
  options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores/{storeId}/terminalLogos', params, keyArgs] as const
}

export function useGetStoresStoreIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoresStoreIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdTerminalLogosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchStoresStoreIdTerminalLogosKey() {
  return ['stores', '/stores/{storeId}/terminalLogos', 'PATCH'] as const
}

export function usePatchStoresStoreIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStoresStoreIdTerminalLogosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[0]
        options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[0]
            options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .stores(params)
          .terminalLogos.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoresStoreIdTerminalSettingsKey(
  params: Parameters<typeof client.stores>[0],
) {
  return ['stores', '/stores/{storeId}/terminalSettings', params] as const
}

export function useGetStoresStoreIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoresStoreIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoresStoreIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stores(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchStoresStoreIdTerminalSettingsKey() {
  return ['stores', '/stores/{storeId}/terminalSettings', 'PATCH'] as const
}

export function usePatchStoresStoreIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchStoresStoreIdTerminalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .stores(params)
          .terminalSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTerminalsKey(options?: Parameters<typeof client.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terminals', '/terminals', keyArgs] as const
}

export function useGetTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.terminals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.terminals.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTerminalsScheduleActionsKey() {
  return ['terminals', '/terminals/scheduleActions', 'POST'] as const
}

export function usePostTerminalsScheduleActions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.terminals.scheduleActions.post>[0]
      options?: Parameters<typeof client.terminals.scheduleActions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTerminalsScheduleActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.terminals.scheduleActions.post>[0]
        options?: Parameters<typeof client.terminals.scheduleActions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.terminals.scheduleActions.post>[0]
            options?: Parameters<typeof client.terminals.scheduleActions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.terminals.scheduleActions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTerminalsTerminalIdReassignKey() {
  return ['terminals', '/terminals/{terminalId}/reassign', 'POST'] as const
}

export function usePostTerminalsTerminalIdReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTerminalsTerminalIdReassignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[0]
            options?: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.terminals(params).reassign.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTerminalsTerminalIdTerminalLogosKey(
  params: Parameters<typeof client.terminals>[0],
) {
  return ['terminals', '/terminals/{terminalId}/terminalLogos', params] as const
}

export function useGetTerminalsTerminalIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsTerminalIdTerminalLogosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTerminalsTerminalIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsTerminalIdTerminalLogosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals(params).terminalLogos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTerminalsTerminalIdTerminalLogosKey() {
  return ['terminals', '/terminals/{terminalId}/terminalLogos', 'PATCH'] as const
}

export function usePatchTerminalsTerminalIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTerminalsTerminalIdTerminalLogosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .terminals(params)
          .terminalLogos.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTerminalsTerminalIdTerminalSettingsKey(
  params: Parameters<typeof client.terminals>[0],
) {
  return ['terminals', '/terminals/{terminalId}/terminalSettings', params] as const
}

export function useGetTerminalsTerminalIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsTerminalIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTerminalsTerminalIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTerminalsTerminalIdTerminalSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.terminals(params).terminalSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchTerminalsTerminalIdTerminalSettingsKey() {
  return ['terminals', '/terminals/{terminalId}/terminalSettings', 'PATCH'] as const
}

export function usePatchTerminalsTerminalIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTerminalsTerminalIdTerminalSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.terminals>['terminalSettings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .terminals(params)
          .terminalSettings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdCampaignManagementKey() {
  return ['companies', '/companies/{companyId}/campaignManagement', 'POST'] as const
}

export function usePostCompaniesCompanyIdCampaignManagement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdCampaignManagementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['campaignManagement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/accountHolders/{accountHolderId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdKey(
            params,
            params2,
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
              ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement.accountHolders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdKey(
            params,
            params2,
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
              ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement.accountHolders(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    'DELETE',
  ] as const
}

export function useDeleteCompaniesCompanyIdCampaignManagementDonationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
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
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    'PATCH',
  ] as const
}

export function usePatchCompaniesCompanyIdCampaignManagementDonationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}/status/{status}',
    'POST',
  ] as const
}

export function usePostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
          >['post']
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
                ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .campaignManagement(params2)
          .status(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdClientCertificatesKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/clientCertificates', params] as const
}

export function useGetCompaniesCompanyIdClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdClientCertificatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).clientCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdClientCertificatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).clientCertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdClientCertificatesKey() {
  return ['companies', '/companies/{companyId}/clientCertificates', 'POST'] as const
}

export function usePostCompaniesCompanyIdClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdClientCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['clientCertificates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .clientCertificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdNonprofitsKey() {
  return ['companies', '/companies/{companyId}/nonprofits', 'POST'] as const
}

export function usePostCompaniesCompanyIdNonprofits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdNonprofitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .nonprofits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalThemesKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalThemes', params, keyArgs] as const
}

export function useGetCompaniesCompanyIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalThemesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalThemesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.companies(params).terminalThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalThemesKey() {
  return ['companies', '/companies/{companyId}/terminalThemes', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalThemesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalThemesUnapplyKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/unapply', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalThemesUnapplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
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
              ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes.unapply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCompaniesCompanyIdTerminalThemesIdKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', params, params2] as const
}

export function useGetCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalThemesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCompaniesCompanyIdTerminalThemesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCompaniesCompanyIdTerminalThemesIdKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', 'DELETE'] as const
}

export function useDeleteCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompaniesCompanyIdTerminalThemesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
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
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCompaniesCompanyIdTerminalThemesIdKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', 'PATCH'] as const
}

export function usePatchCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCompaniesCompanyIdTerminalThemesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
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
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalThemesIdApplyKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalThemesIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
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
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalThemesIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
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
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCompaniesCompanyIdTerminalThemesIdAssetsKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets', 'DELETE'] as const
}

export function useDeleteCompaniesCompanyIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCompaniesCompanyIdTerminalThemesIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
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
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .assets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets/replace', 'POST'] as const
}

export function usePostCompaniesCompanyIdTerminalThemesIdAssetsReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['terminalThemes']
            >['assets']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['terminalThemes']
          >['assets']['replace']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['terminalThemes']
          >['assets']['replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.companies>['terminalThemes']
            >['assets']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['terminalThemes']
          >['assets']['replace']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.companies>['terminalThemes']
          >['assets']['replace']['post']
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
                ReturnType<typeof client.companies>['terminalThemes']
              >['assets']['replace']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.companies>['terminalThemes']
              >['assets']['replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .terminalThemes(params2)
          .assets.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalThemesKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalThemes', params, keyArgs] as const
}

export function useGetMerchantsMerchantIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalThemesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalThemesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.merchants(params).terminalThemes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalThemesKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalThemesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalThemesUnapplyKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/unapply', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalThemesUnapplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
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
              ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes.unapply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMerchantsMerchantIdTerminalThemesIdKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', params, params2] as const
}

export function useGetMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalThemesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMerchantsMerchantIdTerminalThemesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdTerminalThemesIdKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', 'DELETE'] as const
}

export function useDeleteMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantsMerchantIdTerminalThemesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMerchantsMerchantIdTerminalThemesIdKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', 'PATCH'] as const
}

export function usePatchMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMerchantsMerchantIdTerminalThemesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalThemesIdApplyKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalThemesIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/assets', 'POST'] as const
}

export function usePostMerchantsMerchantIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalThemesIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMerchantsMerchantIdTerminalThemesIdAssetsKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/assets', 'DELETE'] as const
}

export function useDeleteMerchantsMerchantIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMerchantsMerchantIdTerminalThemesIdAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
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
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .assets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/terminalThemes/{id}/assets/replace',
    'POST',
  ] as const
}

export function usePostMerchantsMerchantIdTerminalThemesIdAssetsReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['terminalThemes']
            >['assets']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['terminalThemes']
          >['assets']['replace']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['terminalThemes']
          >['assets']['replace']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.merchants>['terminalThemes']
            >['assets']['replace']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['terminalThemes']
          >['assets']['replace']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.merchants>['terminalThemes']
          >['assets']['replace']['post']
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
                ReturnType<typeof client.merchants>['terminalThemes']
              >['assets']['replace']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.merchants>['terminalThemes']
              >['assets']['replace']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .merchants(params)
          .terminalThemes(params2)
          .assets.replace.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoresStoreIdTerminalThemesUnapplyKey() {
  return ['stores', '/stores/{storeId}/terminalThemes/unapply', 'POST'] as const
}

export function usePostStoresStoreIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoresStoreIdTerminalThemesUnapplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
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
              ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .stores(params)
          .terminalThemes.unapply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStoresStoreIdTerminalThemesIdApplyKey() {
  return ['stores', '/stores/{storeId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function usePostStoresStoreIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  params2: Parameters<ReturnType<typeof client.stores>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoresStoreIdTerminalThemesIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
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
              ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .stores(params)
          .terminalThemes(params2)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTerminalsTerminalIdTerminalThemesUnapplyKey() {
  return ['terminals', '/terminals/{terminalId}/terminalThemes/unapply', 'POST'] as const
}

export function usePostTerminalsTerminalIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTerminalsTerminalIdTerminalThemesUnapplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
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
              ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .terminals(params)
          .terminalThemes.unapply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTerminalsTerminalIdTerminalThemesIdApplyKey() {
  return ['terminals', '/terminals/{terminalId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function usePostTerminalsTerminalIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  params2: Parameters<ReturnType<typeof client.terminals>['terminalThemes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTerminalsTerminalIdTerminalThemesIdApplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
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
              ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .terminals(params)
          .terminalThemes(params2)
          .apply.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
