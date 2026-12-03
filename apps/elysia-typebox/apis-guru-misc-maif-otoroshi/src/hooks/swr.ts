import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getLinesKey() {
  return ['lines'] as const
}

export function getNewKey() {
  return ['new'] as const
}

export function getGetApiApikeysKey() {
  return ['api', '/api/apikeys'] as const
}

export function useGetApiApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiApikeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiApikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.apikeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.apikeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiApikeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.apikeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAuthsKey() {
  return ['api', '/api/auths'] as const
}

export function useGetApiAuths<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.auths.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuths<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.auths.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.auths.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auths.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAuthsKey() {
  return ['api', '/api/auths', 'POST'] as const
}

export function usePostApiAuths<
  TError = Exclude<Awaited<ReturnType<typeof client.api.auths.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.auths.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.auths.post>[0]
      options?: Parameters<typeof client.api.auths.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.auths.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.auths.post>[0]
        options?: Parameters<typeof client.api.auths.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.auths.post>[0]
            options?: Parameters<typeof client.api.auths.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auths.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAuthsIdKey(params: Parameters<typeof client.api.auths>[0]) {
  return ['api', '/api/auths/{id}', params] as const
}

export function useGetApiAuthsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auths(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.auths>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAuthsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.auths(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAuthsIdKey() {
  return ['api', '/api/auths/{id}', 'PUT'] as const
}

export function usePutApiAuthsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.auths>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAuthsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.auths>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.auths>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auths(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAuthsIdKey() {
  return ['api', '/api/auths/{id}', 'DELETE'] as const
}

export function useDeleteApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.auths>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAuthsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.auths>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.auths>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auths(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAuthsIdKey() {
  return ['api', '/api/auths/{id}', 'PATCH'] as const
}

export function usePatchApiAuthsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.auths>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.auths>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAuthsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.auths>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.auths>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.auths>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.auths>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.auths>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.auths(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCertificatesKey() {
  return ['api', '/api/certificates'] as const
}

export function useGetApiCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCertificatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCertificatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCertificatesKey() {
  return ['api', '/api/certificates', 'POST'] as const
}

export function usePostApiCertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.certificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.certificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.certificates.post>[0]
      options?: Parameters<typeof client.api.certificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.certificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.certificates.post>[0]
        options?: Parameters<typeof client.api.certificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.certificates.post>[0]
            options?: Parameters<typeof client.api.certificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCertificatesIdKey(params: Parameters<typeof client.api.certificates>[0]) {
  return ['api', '/api/certificates/{id}', params] as const
}

export function useGetApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCertificatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCertificatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCertificatesIdKey() {
  return ['api', '/api/certificates/{id}', 'PUT'] as const
}

export function usePutApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.certificates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCertificatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.certificates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.certificates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.certificates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCertificatesIdKey() {
  return ['api', '/api/certificates/{id}', 'DELETE'] as const
}

export function useDeleteApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCertificatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.certificates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCertificatesIdKey() {
  return ['api', '/api/certificates/{id}', 'PATCH'] as const
}

export function usePatchApiCertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.certificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCertificatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.certificates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.certificates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.certificates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.certificates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.certificates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.certificates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiClientValidatorsKey() {
  return ['api', '/api/client-validators'] as const
}

export function useGetApiClientValidators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['client-validators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientValidatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['client-validators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClientValidators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['client-validators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientValidatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['client-validators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['client-validators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiClientValidatorsKey() {
  return ['api', '/api/client-validators', 'POST'] as const
}

export function usePostApiClientValidators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['client-validators']['post']>[0]
      options?: Parameters<(typeof client.api)['client-validators']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientValidatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['client-validators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['client-validators']['post']>[0]
        options?: Parameters<(typeof client.api)['client-validators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['client-validators']['post']>[0]
            options?: Parameters<(typeof client.api)['client-validators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['client-validators'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiClientValidatorsIdKey(
  params: Parameters<(typeof client.api)['client-validators']>[0],
) {
  return ['api', '/api/client-validators/{id}', params] as const
}

export function useGetApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientValidatorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['client-validators'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientValidatorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['client-validators'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiClientValidatorsIdKey() {
  return ['api', '/api/client-validators/{id}', 'PUT'] as const
}

export function usePutApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiClientValidatorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['client-validators'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiClientValidatorsIdKey() {
  return ['api', '/api/client-validators/{id}', 'DELETE'] as const
}

export function useDeleteApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiClientValidatorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['client-validators'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiClientValidatorsIdKey() {
  return ['api', '/api/client-validators/{id}', 'PATCH'] as const
}

export function usePatchApiClientValidatorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['client-validators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiClientValidatorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['client-validators']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['client-validators']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['client-validators'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataExporterConfigsKey() {
  return ['api', '/api/data-exporter-configs'] as const
}

export function useGetApiDataExporterConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['data-exporter-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataExporterConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['data-exporter-configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['data-exporter-configs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiDataExporterConfigsKey() {
  return ['api', '/api/data-exporter-configs', 'POST'] as const
}

export function usePostApiDataExporterConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['post']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataExporterConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['data-exporter-configs']['post']>[0]
        options?: Parameters<(typeof client.api)['data-exporter-configs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['data-exporter-configs']['post']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiDataExporterConfigsBulkKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'PUT'] as const
}

export function usePutApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataExporterConfigsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[0]
        options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs']._bulk.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiDataExporterConfigsBulkKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'POST'] as const
}

export function usePostApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDataExporterConfigsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[0]
        options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs']._bulk.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiDataExporterConfigsBulkKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'DELETE'] as const
}

export function useDeleteApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataExporterConfigsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[0]
        options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs']._bulk.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiDataExporterConfigsBulkKey() {
  return ['api', '/api/data-exporter-configs/_bulk', 'PATCH'] as const
}

export function usePatchApiDataExporterConfigsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[0]
      options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataExporterConfigsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[0]
        options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[0]
            options?: Parameters<(typeof client.api)['data-exporter-configs']['_bulk']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs']._bulk.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDataExporterConfigsTemplateKey(
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/data-exporter-configs/_template', keyArgs] as const
}

export function useGetApiDataExporterConfigsTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['data-exporter-configs']._template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataExporterConfigsTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['data-exporter-configs']['_template']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsTemplateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['data-exporter-configs']['_template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['data-exporter-configs']._template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDataExporterConfigsDataExporterConfigIdKey(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
) {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', params] as const
}

export function useGetApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsDataExporterConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['data-exporter-configs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDataExporterConfigsDataExporterConfigIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['data-exporter-configs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiDataExporterConfigsDataExporterConfigIdKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'PUT'] as const
}

export function usePutApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiDataExporterConfigsDataExporterConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiDataExporterConfigsDataExporterConfigIdKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'DELETE'] as const
}

export function useDeleteApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiDataExporterConfigsDataExporterConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['data-exporter-configs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiDataExporterConfigsDataExporterConfigIdKey() {
  return ['api', '/api/data-exporter-configs/{dataExporterConfigId}', 'PATCH'] as const
}

export function usePatchApiDataExporterConfigsDataExporterConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['data-exporter-configs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiDataExporterConfigsDataExporterConfigIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['data-exporter-configs']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api)['data-exporter-configs']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['data-exporter-configs'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGlobalconfigKey() {
  return ['api', '/api/globalconfig'] as const
}

export function useGetApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.globalconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGlobalconfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.globalconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.globalconfig.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGlobalconfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.globalconfig.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.globalconfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiGlobalconfigKey() {
  return ['api', '/api/globalconfig', 'PUT'] as const
}

export function usePutApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.globalconfig.put>[0]
      options?: Parameters<typeof client.api.globalconfig.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiGlobalconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.globalconfig.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.globalconfig.put>[0]
        options?: Parameters<typeof client.api.globalconfig.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.globalconfig.put>[0]
            options?: Parameters<typeof client.api.globalconfig.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.globalconfig.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiGlobalconfigKey() {
  return ['api', '/api/globalconfig', 'PATCH'] as const
}

export function usePatchApiGlobalconfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.globalconfig.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.globalconfig.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.globalconfig.patch>[0]
      options?: Parameters<typeof client.api.globalconfig.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiGlobalconfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.globalconfig.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.globalconfig.patch>[0]
        options?: Parameters<typeof client.api.globalconfig.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.globalconfig.patch>[0]
            options?: Parameters<typeof client.api.globalconfig.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.globalconfig.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsKey() {
  return ['api', '/api/groups'] as const
}

export function useGetApiGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiGroupsKey() {
  return ['api', '/api/groups', 'POST'] as const
}

export function usePostApiGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.groups.post>[0]
      options?: Parameters<typeof client.api.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.groups.post>[0]
        options?: Parameters<typeof client.api.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.groups.post>[0]
            options?: Parameters<typeof client.api.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsGroupIdApikeysKey(params: Parameters<typeof client.api.groups>[0]) {
  return ['api', '/api/groups/{groupId}/apikeys', params] as const
}

export function useGetApiGroupsGroupIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupsGroupIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiGroupsGroupIdApikeysKey() {
  return ['api', '/api/groups/{groupId}/apikeys', 'POST'] as const
}

export function usePostApiGroupsGroupIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiGroupsGroupIdApikeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['apikeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.groups(params).apikeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsGroupIdApikeysClientIdKey(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
) {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', params, params2] as const
}

export function useGetApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).apikeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).apikeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiGroupsGroupIdApikeysClientIdKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'PUT'] as const
}

export function usePutApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiGroupsGroupIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiGroupsGroupIdApikeysClientIdKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'DELETE'] as const
}

export function useDeleteApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiGroupsGroupIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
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
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiGroupsGroupIdApikeysClientIdKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}', 'PATCH'] as const
}

export function usePatchApiGroupsGroupIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiGroupsGroupIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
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
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsGroupIdApikeysClientIdQuotasKey(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
) {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}/quotas', params, params2] as const
}

export function useGetApiGroupsGroupIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysClientIdQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupsGroupIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsGroupIdApikeysClientIdQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiGroupsGroupIdApikeysClientIdQuotasKey() {
  return ['api', '/api/groups/{groupId}/apikeys/{clientId}/quotas', 'DELETE'] as const
}

export function useDeleteApiGroupsGroupIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  params2: Parameters<ReturnType<typeof client.api.groups>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiGroupsGroupIdApikeysClientIdQuotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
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
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.groups>['apikeys']>['quotas']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .groups(params)
          .apikeys(params2)
          .quotas.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsServiceGroupIdKey(params: Parameters<typeof client.api.groups>[0]) {
  return ['api', '/api/groups/{serviceGroupId}', params] as const
}

export function useGetApiGroupsServiceGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsServiceGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupsServiceGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsServiceGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiGroupsServiceGroupIdKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'PUT'] as const
}

export function usePutApiGroupsServiceGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiGroupsServiceGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiGroupsServiceGroupIdKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'DELETE'] as const
}

export function useDeleteApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiGroupsServiceGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiGroupsServiceGroupIdKey() {
  return ['api', '/api/groups/{serviceGroupId}', 'PATCH'] as const
}

export function usePatchApiGroupsServiceGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiGroupsServiceGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiGroupsServiceGroupIdServicesKey(
  params: Parameters<typeof client.api.groups>[0],
) {
  return ['api', '/api/groups/{serviceGroupId}/services', params] as const
}

export function useGetApiGroupsServiceGroupIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsServiceGroupIdServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiGroupsServiceGroupIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.groups>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiGroupsServiceGroupIdServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.groups>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.groups(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiImportKey() {
  return ['api', '/api/import', 'POST'] as const
}

export function usePostApiImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.import.post>[0]
      options?: Parameters<typeof client.api.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.import.post>[0]
        options?: Parameters<typeof client.api.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.import.post>[0]
            options?: Parameters<typeof client.api.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLiveKey() {
  return ['api', '/api/live'] as const
}

export function useGetApiLive<
  TError = Exclude<Awaited<ReturnType<typeof client.api.live.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.live.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.live.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLive<
  TError = Exclude<Awaited<ReturnType<typeof client.api.live.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.live.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLiveKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.live.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.live.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLiveIdKey(params: Parameters<typeof client.api.live>[0]) {
  return ['api', '/api/live/{id}', params] as const
}

export function useGetApiLiveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.live>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLiveIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.live(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLiveId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.live>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.live>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLiveIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.live>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.live(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiOtoroshiJsonKey() {
  return ['api', '/api/otoroshi.json'] as const
}

export function useGetApiOtoroshiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOtoroshiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['otoroshi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiOtoroshiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api)['otoroshi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiOtoroshiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['otoroshi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['otoroshi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiOtoroshiJsonKey() {
  return ['api', '/api/otoroshi.json', 'POST'] as const
}

export function usePostApiOtoroshiJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['otoroshi.json']['post']>[0]
      options?: Parameters<(typeof client.api)['otoroshi.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiOtoroshiJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['otoroshi.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['otoroshi.json']['post']>[0]
        options?: Parameters<(typeof client.api)['otoroshi.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['otoroshi.json']['post']>[0]
            options?: Parameters<(typeof client.api)['otoroshi.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['otoroshi.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiScriptsKey() {
  return ['api', '/api/scripts'] as const
}

export function useGetApiScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.scripts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiScriptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.scripts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiScriptsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.scripts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiScriptsKey() {
  return ['api', '/api/scripts', 'POST'] as const
}

export function usePostApiScripts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.scripts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.scripts.post>[0]
      options?: Parameters<typeof client.api.scripts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiScriptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.scripts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.scripts.post>[0]
        options?: Parameters<typeof client.api.scripts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.scripts.post>[0]
            options?: Parameters<typeof client.api.scripts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.scripts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiScriptsCompileKey() {
  return ['api', '/api/scripts/_compile', 'POST'] as const
}

export function usePostApiScriptsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.scripts._compile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.scripts._compile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.scripts._compile.post>[0]
      options?: Parameters<typeof client.api.scripts._compile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiScriptsCompileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.scripts._compile.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.scripts._compile.post>[0]
        options?: Parameters<typeof client.api.scripts._compile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.scripts._compile.post>[0]
            options?: Parameters<typeof client.api.scripts._compile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.scripts._compile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiScriptsScriptIdKey(params: Parameters<typeof client.api.scripts>[0]) {
  return ['api', '/api/scripts/{scriptId}', params] as const
}

export function useGetApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiScriptsScriptIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.scripts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.scripts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiScriptsScriptIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.scripts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiScriptsScriptIdKey() {
  return ['api', '/api/scripts/{scriptId}', 'PUT'] as const
}

export function usePutApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.scripts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiScriptsScriptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.scripts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.scripts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.scripts(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiScriptsScriptIdKey() {
  return ['api', '/api/scripts/{scriptId}', 'DELETE'] as const
}

export function useDeleteApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiScriptsScriptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.scripts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiScriptsScriptIdKey() {
  return ['api', '/api/scripts/{scriptId}', 'PATCH'] as const
}

export function usePatchApiScriptsScriptId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.scripts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.scripts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiScriptsScriptIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.scripts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.scripts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.scripts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.scripts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.scripts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.scripts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesKey() {
  return ['api', '/api/services'] as const
}

export function useGetApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiServicesKey() {
  return ['api', '/api/services', 'POST'] as const
}

export function usePostApiServices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.services.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.services.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.services.post>[0]
      options?: Parameters<typeof client.api.services.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.services.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.services.post>[0]
        options?: Parameters<typeof client.api.services.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.services.post>[0]
            options?: Parameters<typeof client.api.services.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdKey(params: Parameters<typeof client.api.services>[0]) {
  return ['api', '/api/services/{serviceId}', params] as const
}

export function useGetApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiServicesServiceIdKey() {
  return ['api', '/api/services/{serviceId}', 'PUT'] as const
}

export function usePutApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiServicesServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.services(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiServicesServiceIdKey() {
  return ['api', '/api/services/{serviceId}', 'DELETE'] as const
}

export function useDeleteApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServicesServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.services(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiServicesServiceIdKey() {
  return ['api', '/api/services/{serviceId}', 'PATCH'] as const
}

export function usePatchApiServicesServiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiServicesServiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.services(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdApikeysKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys', params] as const
}

export function useGetApiServicesServiceIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).apikeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiServicesServiceIdApikeysKey() {
  return ['api', '/api/services/{serviceId}/apikeys', 'POST'] as const
}

export function usePostApiServicesServiceIdApikeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiServicesServiceIdApikeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['apikeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['apikeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .apikeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdApikeysClientIdKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', params, params2] as const
}

export function useGetApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiServicesServiceIdApikeysClientIdKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'PUT'] as const
}

export function usePutApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiServicesServiceIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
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
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiServicesServiceIdApikeysClientIdKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'DELETE'] as const
}

export function useDeleteApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServicesServiceIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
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
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiServicesServiceIdApikeysClientIdKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}', 'PATCH'] as const
}

export function usePatchApiServicesServiceIdApikeysClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiServicesServiceIdApikeysClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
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
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdApikeysClientIdGroupKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/group', params, params2] as const
}

export function useGetApiServicesServiceIdApikeysClientIdGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdGroupKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdApikeysClientIdGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdGroupKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['group']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiServicesServiceIdApikeysClientIdQuotasKey(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
) {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/quotas', params, params2] as const
}

export function useGetApiServicesServiceIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdApikeysClientIdQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiServicesServiceIdApikeysClientIdQuotasKey() {
  return ['api', '/api/services/{serviceId}/apikeys/{clientId}/quotas', 'DELETE'] as const
}

export function useDeleteApiServicesServiceIdApikeysClientIdQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  params2: Parameters<ReturnType<typeof client.api.services>['apikeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServicesServiceIdApikeysClientIdQuotasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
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
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.services>['apikeys']>['quotas']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .apikeys(params2)
          .quotas.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdTargetsKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/targets', params] as const
}

export function useGetApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdTargetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['targets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdTargetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).targets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiServicesServiceIdTargetsKey() {
  return ['api', '/api/services/{serviceId}/targets', 'POST'] as const
}

export function usePostApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiServicesServiceIdTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiServicesServiceIdTargetsKey() {
  return ['api', '/api/services/{serviceId}/targets', 'DELETE'] as const
}

export function useDeleteApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServicesServiceIdTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .targets.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiServicesServiceIdTargetsKey() {
  return ['api', '/api/services/{serviceId}/targets', 'PATCH'] as const
}

export function usePatchApiServicesServiceIdTargets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiServicesServiceIdTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['targets']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['targets']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .targets.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiServicesServiceIdTemplateKey(
  params: Parameters<typeof client.api.services>[0],
) {
  return ['api', '/api/services/{serviceId}/template', params] as const
}

export function useGetApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.services>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiServicesServiceIdTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.services(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiServicesServiceIdTemplateKey() {
  return ['api', '/api/services/{serviceId}/template', 'PUT'] as const
}

export function usePutApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['template']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiServicesServiceIdTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['template']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['template']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .template.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiServicesServiceIdTemplateKey() {
  return ['api', '/api/services/{serviceId}/template', 'POST'] as const
}

export function usePostApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['template']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiServicesServiceIdTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.services>['template']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.services>['template']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiServicesServiceIdTemplateKey() {
  return ['api', '/api/services/{serviceId}/template', 'DELETE'] as const
}

export function useDeleteApiServicesServiceIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiServicesServiceIdTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.services>['template']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.services>['template']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .services(params)
          .template.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSnowmonkeyStartKey() {
  return ['api', '/api/snowmonkey/_start', 'POST'] as const
}

export function usePostApiSnowmonkeyStart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.snowmonkey._start.post>[0]
      options?: Parameters<typeof client.api.snowmonkey._start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSnowmonkeyStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey._start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.snowmonkey._start.post>[0]
        options?: Parameters<typeof client.api.snowmonkey._start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.snowmonkey._start.post>[0]
            options?: Parameters<typeof client.api.snowmonkey._start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.snowmonkey._start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSnowmonkeyStopKey() {
  return ['api', '/api/snowmonkey/_stop', 'POST'] as const
}

export function usePostApiSnowmonkeyStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.snowmonkey._stop.post>[0]
      options?: Parameters<typeof client.api.snowmonkey._stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSnowmonkeyStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey._stop.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.snowmonkey._stop.post>[0]
        options?: Parameters<typeof client.api.snowmonkey._stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.snowmonkey._stop.post>[0]
            options?: Parameters<typeof client.api.snowmonkey._stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.snowmonkey._stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSnowmonkeyConfigKey() {
  return ['api', '/api/snowmonkey/config'] as const
}

export function useGetApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.snowmonkey.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSnowmonkeyConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.snowmonkey.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.snowmonkey.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSnowmonkeyConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.snowmonkey.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiSnowmonkeyConfigKey() {
  return ['api', '/api/snowmonkey/config', 'PUT'] as const
}

export function usePutApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.snowmonkey.config.put>[0]
      options?: Parameters<typeof client.api.snowmonkey.config.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiSnowmonkeyConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.config.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.snowmonkey.config.put>[0]
        options?: Parameters<typeof client.api.snowmonkey.config.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.snowmonkey.config.put>[0]
            options?: Parameters<typeof client.api.snowmonkey.config.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.snowmonkey.config.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiSnowmonkeyConfigKey() {
  return ['api', '/api/snowmonkey/config', 'PATCH'] as const
}

export function usePatchApiSnowmonkeyConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.snowmonkey.config.patch>[0]
      options?: Parameters<typeof client.api.snowmonkey.config.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSnowmonkeyConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.config.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.snowmonkey.config.patch>[0]
        options?: Parameters<typeof client.api.snowmonkey.config.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.snowmonkey.config.patch>[0]
            options?: Parameters<typeof client.api.snowmonkey.config.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.snowmonkey.config.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSnowmonkeyOutagesKey() {
  return ['api', '/api/snowmonkey/outages'] as const
}

export function useGetApiSnowmonkeyOutages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.snowmonkey.outages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSnowmonkeyOutagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.snowmonkey.outages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSnowmonkeyOutages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.snowmonkey.outages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiSnowmonkeyOutagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.outages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.snowmonkey.outages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiSnowmonkeyOutagesKey() {
  return ['api', '/api/snowmonkey/outages', 'DELETE'] as const
}

export function useDeleteApiSnowmonkeyOutages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.snowmonkey.outages.delete>[0]
      options?: Parameters<typeof client.api.snowmonkey.outages.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiSnowmonkeyOutagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.snowmonkey.outages.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.snowmonkey.outages.delete>[0]
        options?: Parameters<typeof client.api.snowmonkey.outages.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.snowmonkey.outages.delete>[0]
            options?: Parameters<typeof client.api.snowmonkey.outages.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.snowmonkey.outages.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiVerifiersKey() {
  return ['api', '/api/verifiers'] as const
}

export function useGetApiVerifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.verifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVerifiersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.verifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVerifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.verifiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiVerifiersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.verifiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.verifiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiVerifiersKey() {
  return ['api', '/api/verifiers', 'POST'] as const
}

export function usePostApiVerifiers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.verifiers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.verifiers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.verifiers.post>[0]
      options?: Parameters<typeof client.api.verifiers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiVerifiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.verifiers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.verifiers.post>[0]
        options?: Parameters<typeof client.api.verifiers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.verifiers.post>[0]
            options?: Parameters<typeof client.api.verifiers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.verifiers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiVerifiersVerifierIdKey(
  params: Parameters<typeof client.api.verifiers>[0],
) {
  return ['api', '/api/verifiers/{verifierId}', params] as const
}

export function useGetApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVerifiersVerifierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.verifiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.verifiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVerifiersVerifierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.verifiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiVerifiersVerifierIdKey() {
  return ['api', '/api/verifiers/{verifierId}', 'PUT'] as const
}

export function usePutApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.verifiers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiVerifiersVerifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.verifiers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.verifiers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.verifiers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiVerifiersVerifierIdKey() {
  return ['api', '/api/verifiers/{verifierId}', 'DELETE'] as const
}

export function useDeleteApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiVerifiersVerifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.verifiers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiVerifiersVerifierIdKey() {
  return ['api', '/api/verifiers/{verifierId}', 'PATCH'] as const
}

export function usePatchApiVerifiersVerifierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.verifiers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiVerifiersVerifierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.verifiers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.verifiers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.verifiers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLinesKey() {
  return ['lines', '/lines'] as const
}

export function useGetLines<
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetLinesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLines<
  TError = Exclude<Awaited<ReturnType<typeof client.lines.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetLinesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLinesLineServicesKey(params: Parameters<typeof client.lines>[0]) {
  return ['lines', '/lines/{line}/services', params] as const
}

export function useGetLinesLineServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinesLineServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lines(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinesLineServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lines>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lines>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinesLineServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lines>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lines(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNewApikeyKey() {
  return ['new', '/new/apikey'] as const
}

export function useGetNewApikey<
  TError = Exclude<Awaited<ReturnType<typeof client.new.apikey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.apikey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewApikeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.apikey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNewApikey<
  TError = Exclude<Awaited<ReturnType<typeof client.new.apikey.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.apikey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewApikeyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.new.apikey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.apikey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNewGroupKey() {
  return ['new', '/new/group'] as const
}

export function useGetNewGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.new.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNewGroup<
  TError = Exclude<Awaited<ReturnType<typeof client.new.group.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.group.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewGroupKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.new.group.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.group.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNewServiceKey() {
  return ['new', '/new/service'] as const
}

export function useGetNewService<
  TError = Exclude<Awaited<ReturnType<typeof client.new.service.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.service.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewServiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.service.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNewService<
  TError = Exclude<Awaited<ReturnType<typeof client.new.service.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.new.service.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNewServiceKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.new.service.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.new.service.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
