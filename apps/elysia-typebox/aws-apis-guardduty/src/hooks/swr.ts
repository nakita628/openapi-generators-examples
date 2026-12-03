import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getDetectorKey() {
  return ['detector'] as const
}

export function getInvitationKey() {
  return ['invitation'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetDetectorDetectorIdAdministratorKey(
  params: Parameters<typeof client.detector>[0],
) {
  return ['detector', '/detector/{detectorId}/administrator', params] as const
}

export function useGetDetectorDetectorIdAdministrator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['administrator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdAdministratorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).administrator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdAdministrator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['administrator']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdAdministratorKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).administrator.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdAdministratorKey() {
  return ['detector', '/detector/{detectorId}/administrator', 'POST'] as const
}

export function usePostDetectorDetectorIdAdministrator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdAdministratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .administrator.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdMasterKey(params: Parameters<typeof client.detector>[0]) {
  return ['detector', '/detector/{detectorId}/master', params] as const
}

export function useGetDetectorDetectorIdMaster<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['master']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMasterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdMaster<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['master']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMasterKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).master.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMasterKey() {
  return ['detector', '/detector/{detectorId}/master', 'POST'] as const
}

export function usePostDetectorDetectorIdMaster<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['master']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['master']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['master']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['master']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['master']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['master']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).master.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsArchiveKey() {
  return ['detector', '/detector/{detectorId}/findings/archive', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['findings']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorKey(options?: Parameters<typeof client.detector.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector', keyArgs] as const
}

export function useGetDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.detector.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.detector.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.detector.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.detector.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorKey() {
  return ['detector', '/detector', 'POST'] as const
}

export function usePostDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.detector.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.detector.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.detector.post>[0]
      options?: Parameters<typeof client.detector.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.detector.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.detector.post>[0]
        options?: Parameters<typeof client.detector.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.detector.post>[0]
            options?: Parameters<typeof client.detector.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdFilterKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/filter', params, keyArgs] as const
}

export function useGetDetectorDetectorIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdFilterKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).filter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdFilterKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).filter.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFilterKey() {
  return ['detector', '/detector/{detectorId}/filter', 'POST'] as const
}

export function usePostDetectorDetectorIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['filter']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['filter']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['filter']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['filter']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['filter']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['filter']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).filter.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdIpsetKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/ipset', params, keyArgs] as const
}

export function useGetDetectorDetectorIdIpset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdIpsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).ipset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdIpset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdIpsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).ipset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdIpsetKey() {
  return ['detector', '/detector/{detectorId}/ipset', 'POST'] as const
}

export function usePostDetectorDetectorIdIpset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdIpsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).ipset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdMemberKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/member', params, keyArgs] as const
}

export function useGetDetectorDetectorIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMemberKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).member.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberKey() {
  return ['detector', '/detector/{detectorId}/member', 'POST'] as const
}

export function usePostDetectorDetectorIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).member.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdPublishingDestinationKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/publishingDestination', params, keyArgs] as const
}

export function useGetDetectorDetectorIdPublishingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdPublishingDestinationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdPublishingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdPublishingDestinationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdPublishingDestinationKey() {
  return ['detector', '/detector/{detectorId}/publishingDestination', 'POST'] as const
}

export function usePostDetectorDetectorIdPublishingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdPublishingDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['publishingDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsCreateKey() {
  return ['detector', '/detector/{detectorId}/findings/create', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['findings']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdThreatintelsetKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/threatintelset', params, keyArgs] as const
}

export function useGetDetectorDetectorIdThreatintelset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdThreatintelsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).threatintelset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdThreatintelset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdThreatintelsetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).threatintelset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdThreatintelsetKey() {
  return ['detector', '/detector/{detectorId}/threatintelset', 'POST'] as const
}

export function usePostDetectorDetectorIdThreatintelset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdThreatintelsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .threatintelset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationDeclineKey() {
  return ['invitation', '/invitation/decline', 'POST'] as const
}

export function usePostInvitationDecline<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.decline.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.decline.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitation.decline.post>[0]
      options?: Parameters<typeof client.invitation.decline.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitation.decline.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitation.decline.post>[0]
        options?: Parameters<typeof client.invitation.decline.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitation.decline.post>[0]
            options?: Parameters<typeof client.invitation.decline.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitation.decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdKey(params: Parameters<typeof client.detector>[0]) {
  return ['detector', '/detector/{detectorId}', params] as const
}

export function useGetDetectorDetectorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdKey() {
  return ['detector', '/detector/{detectorId}', 'POST'] as const
}

export function usePostDetectorDetectorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDetectorDetectorIdKey() {
  return ['detector', '/detector/{detectorId}', 'DELETE'] as const
}

export function useDeleteDetectorDetectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.detector>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDetectorDetectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.detector>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.detector>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdFilterFilterNameKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
) {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', params, params2] as const
}

export function useGetDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdFilterFilterNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).filter(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdFilterFilterNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).filter(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFilterFilterNameKey() {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', 'POST'] as const
}

export function usePostDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFilterFilterNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['filter']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .filter(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDetectorDetectorIdFilterFilterNameKey() {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', 'DELETE'] as const
}

export function useDeleteDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDetectorDetectorIdFilterFilterNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['filter']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .filter(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdIpsetIpSetIdKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
) {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', params, params2] as const
}

export function useGetDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdIpsetIpSetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).ipset(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdIpsetIpSetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).ipset(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdIpsetIpSetIdKey() {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', 'POST'] as const
}

export function usePostDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdIpsetIpSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .ipset(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDetectorDetectorIdIpsetIpSetIdKey() {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', 'DELETE'] as const
}

export function useDeleteDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDetectorDetectorIdIpsetIpSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .ipset(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitationDeleteKey() {
  return ['invitation', '/invitation/delete', 'POST'] as const
}

export function usePostInvitationDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invitation.delete.post>[0]
      options?: Parameters<typeof client.invitation.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitationDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invitation.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invitation.delete.post>[0]
        options?: Parameters<typeof client.invitation.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invitation.delete.post>[0]
            options?: Parameters<typeof client.invitation.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invitation.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberDeleteKey() {
  return ['detector', '/detector/{detectorId}/member/delete', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdPublishingDestinationDestinationIdKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
) {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    params,
    params2,
  ] as const
}

export function useGetDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdPublishingDestinationDestinationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdPublishingDestinationDestinationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdPublishingDestinationDestinationIdKey() {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    'POST',
  ] as const
}

export function usePostDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdPublishingDestinationDestinationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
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
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDetectorDetectorIdPublishingDestinationDestinationIdKey() {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    'DELETE',
  ] as const
}

export function useDeleteDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDetectorDetectorIdPublishingDestinationDestinationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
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
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .publishingDestination(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdThreatintelsetThreatIntelSetIdKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
) {
  return [
    'detector',
    '/detector/{detectorId}/threatintelset/{threatIntelSetId}',
    params,
    params2,
  ] as const
}

export function useGetDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdThreatintelsetThreatIntelSetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .threatintelset(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdThreatintelsetThreatIntelSetIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          .threatintelset(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdKey() {
  return ['detector', '/detector/{detectorId}/threatintelset/{threatIntelSetId}', 'POST'] as const
}

export function usePostDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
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
              ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .threatintelset(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdKey() {
  return ['detector', '/detector/{detectorId}/threatintelset/{threatIntelSetId}', 'DELETE'] as const
}

export function useDeleteDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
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
              ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .threatintelset(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMalwareScansKey() {
  return ['detector', '/detector/{detectorId}/malware-scans', 'POST'] as const
}

export function usePostDetectorDetectorIdMalwareScans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMalwareScansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          ['malware-scans'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDetectorDetectorIdAdminKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/admin', params, keyArgs] as const
}

export function useGetDetectorDetectorIdAdmin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdAdminKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdAdmin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdAdminKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detector(params).admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdAdminKey() {
  return ['detector', '/detector/{detectorId}/admin', 'POST'] as const
}

export function usePostDetectorDetectorIdAdmin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['admin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['admin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['admin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['admin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['admin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['admin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).admin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminDisableKey() {
  return ['admin', '/admin/disable', 'POST'] as const
}

export function usePostAdminDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.disable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.disable.post>[0]
      options?: Parameters<typeof client.admin.disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.disable.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.disable.post>[0]
        options?: Parameters<typeof client.admin.disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.disable.post>[0]
            options?: Parameters<typeof client.admin.disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdAdministratorDisassociateKey() {
  return ['detector', '/detector/{detectorId}/administrator/disassociate', 'POST'] as const
}

export function usePostDetectorDetectorIdAdministratorDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.detector>['administrator']['disassociate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['administrator']['disassociate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdAdministratorDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.detector>['administrator']['disassociate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['administrator']['disassociate']['post']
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
              ReturnType<typeof client.detector>['administrator']['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['administrator']['disassociate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .administrator.disassociate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMasterDisassociateKey() {
  return ['detector', '/detector/{detectorId}/master/disassociate', 'POST'] as const
}

export function usePostDetectorDetectorIdMasterDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.detector>['master']['disassociate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['master']['disassociate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMasterDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.detector>['master']['disassociate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['master']['disassociate']['post']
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
              ReturnType<typeof client.detector>['master']['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['master']['disassociate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .master.disassociate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberDisassociateKey() {
  return ['detector', '/detector/{detectorId}/member/disassociate', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['disassociate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['disassociate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberDisassociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['disassociate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['disassociate']['post']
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
              ReturnType<typeof client.detector>['member']['disassociate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['member']['disassociate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.disassociate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEnableKey() {
  return ['admin', '/admin/enable', 'POST'] as const
}

export function usePostAdminEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.enable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.enable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.admin.enable.post>[0]
      options?: Parameters<typeof client.admin.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.admin.enable.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.admin.enable.post>[0]
        options?: Parameters<typeof client.admin.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.admin.enable.post>[0]
            options?: Parameters<typeof client.admin.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdCoverageStatisticsKey() {
  return ['detector', '/detector/{detectorId}/coverage/statistics', 'POST'] as const
}

export function usePostDetectorDetectorIdCoverageStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['coverage']['statistics']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['coverage']['statistics']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdCoverageStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['coverage']['statistics']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['coverage']['statistics']['post']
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
              ReturnType<typeof client.detector>['coverage']['statistics']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['coverage']['statistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .coverage.statistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsGetKey() {
  return ['detector', '/detector/{detectorId}/findings/get', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsStatisticsKey() {
  return ['detector', '/detector/{detectorId}/findings/statistics', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['statistics']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['findings']['statistics']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['statistics']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['findings']['statistics']['post']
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
              ReturnType<typeof client.detector>['findings']['statistics']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['findings']['statistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.statistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvitationCountKey() {
  return ['invitation', '/invitation/count'] as const
}

export function useGetInvitationCount<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitation.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInvitationCountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitation.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvitationCount<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitation.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInvitationCountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitation.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectorDetectorIdMalwareScanSettingsKey(
  params: Parameters<typeof client.detector>[0],
) {
  return ['detector', '/detector/{detectorId}/malware-scan-settings', params] as const
}

export function useGetDetectorDetectorIdMalwareScanSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMalwareScanSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          ['malware-scan-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorDetectorIdMalwareScanSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorDetectorIdMalwareScanSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .detector(params)
          ['malware-scan-settings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMalwareScanSettingsKey() {
  return ['detector', '/detector/{detectorId}/malware-scan-settings', 'POST'] as const
}

export function usePostDetectorDetectorIdMalwareScanSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMalwareScanSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['malware-scan-settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          ['malware-scan-settings'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberDetectorGetKey() {
  return ['detector', '/detector/{detectorId}/member/detector/get', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberDetectorGet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['detector']['get']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['get']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberDetectorGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['detector']['get']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['get']['post']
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
              ReturnType<typeof client.detector>['member']['detector']['get']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['member']['detector']['get']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.detector.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberGetKey() {
  return ['detector', '/detector/{detectorId}/member/get', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).member.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFreeTrialDaysRemainingKey() {
  return ['detector', '/detector/{detectorId}/freeTrial/daysRemaining', 'POST'] as const
}

export function usePostDetectorDetectorIdFreeTrialDaysRemaining<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFreeTrialDaysRemainingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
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
              ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .freeTrial.daysRemaining.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdUsageStatisticsKey() {
  return ['detector', '/detector/{detectorId}/usage/statistics', 'POST'] as const
}

export function usePostDetectorDetectorIdUsageStatistics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdUsageStatisticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['usage']['statistics']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .usage.statistics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberInviteKey() {
  return ['detector', '/detector/{detectorId}/member/invite', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdCoverageKey() {
  return ['detector', '/detector/{detectorId}/coverage', 'POST'] as const
}

export function usePostDetectorDetectorIdCoverage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdCoverageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).coverage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsKey() {
  return ['detector', '/detector/{detectorId}/findings', 'POST'] as const
}

export function usePostDetectorDetectorIdFindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['findings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.detector(params).findings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInvitationKey(options?: Parameters<typeof client.invitation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitation', '/invitation', keyArgs] as const
}

export function useGetInvitation<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInvitation<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.invitation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInvitationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invitation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminKey(options?: Parameters<typeof client.admin.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin', keyArgs] as const
}

export function useGetAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdmin<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.admin.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberStartKey() {
  return ['detector', '/detector/{detectorId}/member/start', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberStopKey() {
  return ['detector', '/detector/{detectorId}/member/stop', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsUnarchiveKey() {
  return ['detector', '/detector/{detectorId}/findings/unarchive', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['findings']['unarchive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.unarchive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdFindingsFeedbackKey() {
  return ['detector', '/detector/{detectorId}/findings/feedback', 'POST'] as const
}

export function usePostDetectorDetectorIdFindingsFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdFindingsFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[0]
        options?: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['findings']['feedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .findings.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorDetectorIdMemberDetectorUpdateKey() {
  return ['detector', '/detector/{detectorId}/member/detector/update', 'POST'] as const
}

export function usePostDetectorDetectorIdMemberDetectorUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorDetectorIdMemberDetectorUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['update']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.detector>['member']['detector']['update']['post']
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
              ReturnType<typeof client.detector>['member']['detector']['update']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.detector>['member']['detector']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .detector(params)
          .member.detector.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
