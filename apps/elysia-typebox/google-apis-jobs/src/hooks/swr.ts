import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3p1beta1Key() {
  return ['v3p1beta1'] as const
}

export function getGetV3p1beta1NameKey(params: Parameters<typeof client.v3p1beta1>[0]) {
  return ['v3p1beta1', '/v3p1beta1/{name}', params] as const
}

export function useGetV3p1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3p1beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3p1beta1NameKey() {
  return ['v3p1beta1', '/v3p1beta1/{name}', 'DELETE'] as const
}

export function useDeleteV3p1beta1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3p1beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3p1beta1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3p1beta1NameKey() {
  return ['v3p1beta1', '/v3p1beta1/{name}', 'PATCH'] as const
}

export function usePatchV3p1beta1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3p1beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3p1beta1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3p1beta1ParentClientEventsKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/clientEvents', 'POST'] as const
}

export function usePostV3p1beta1ParentClientEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentClientEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['clientEvents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3p1beta1(params)
          .clientEvents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3p1beta1ParentCompaniesKey(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3p1beta1', '/v3p1beta1/{parent}/companies', params, keyArgs] as const
}

export function useGetV3p1beta1ParentCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1ParentCompaniesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3p1beta1ParentCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1ParentCompaniesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3p1beta1ParentCompaniesKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/companies', 'POST'] as const
}

export function usePostV3p1beta1ParentCompanies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentCompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['companies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['companies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3p1beta1(params).companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3p1beta1ParentJobsKey(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs', params, keyArgs] as const
}

export function useGetV3p1beta1ParentJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1ParentJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3p1beta1ParentJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3p1beta1ParentJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3p1beta1(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3p1beta1ParentJobsKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs', 'POST'] as const
}

export function usePostV3p1beta1ParentJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3p1beta1(params).jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3p1beta1ParentJobsBatchDeleteKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:batchDelete', 'POST'] as const
}

export function usePostV3p1beta1ParentJobsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentJobsBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:batchDelete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3p1beta1(params)
          ['jobs:batchDelete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3p1beta1ParentJobsSearchKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:search', 'POST'] as const
}

export function usePostV3p1beta1ParentJobsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentJobsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3p1beta1(params)
          ['jobs:search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3p1beta1ParentJobsSearchForAlertKey() {
  return ['v3p1beta1', '/v3p1beta1/{parent}/jobs:searchForAlert', 'POST'] as const
}

export function usePostV3p1beta1ParentJobsSearchForAlert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3p1beta1ParentJobsSearchForAlertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3p1beta1>['jobs:searchForAlert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3p1beta1(params)
          ['jobs:searchForAlert'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
