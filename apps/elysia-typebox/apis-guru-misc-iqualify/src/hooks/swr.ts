import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCourseMappingsKey() {
  return ['course-mappings'] as const
}

export function getCoursesKey() {
  return ['courses'] as const
}

export function getOfferingsKey() {
  return ['offerings'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getGetIndexKey() {
  return ['', '/'] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCourseMappingsKey() {
  return ['course-mappings', '/course-mappings'] as const
}

export function useGetCourseMappings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['course-mappings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['course-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCourseMappingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCourseMappings<
  TError = Exclude<Awaited<ReturnType<(typeof client)['course-mappings']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['course-mappings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCourseMappingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCourseMappingsExternalcourseExternalCourseIdKey(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
) {
  return ['course-mappings', '/course-mappings/externalcourse/{externalCourseId}', params] as const
}

export function useGetCourseMappingsExternalcourseExternalCourseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourseMappingsExternalcourseExternalCourseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings']
          .externalcourse(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCourseMappingsExternalcourseExternalCourseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourseMappingsExternalcourseExternalCourseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings']
          .externalcourse(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCourseMappingsOfferingIdKey(
  params: Parameters<(typeof client)['course-mappings']>[0],
) {
  return ['course-mappings', '/course-mappings/{offeringId}', params] as const
}

export function useGetCourseMappingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourseMappingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCourseMappingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCourseMappingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['course-mappings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCourseMappingsOfferingIdExternalCourseIdKey() {
  return ['course-mappings', '/course-mappings/{offeringId}/{externalCourseId}', 'PUT'] as const
}

export function usePutCourseMappingsOfferingIdExternalCourseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCourseMappingsOfferingIdExternalCourseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['course-mappings'](params)(params2).put(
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

export function getDeleteCourseMappingsOfferingIdExternalCourseIdKey() {
  return ['course-mappings', '/course-mappings/{offeringId}/{externalCourseId}', 'DELETE'] as const
}

export function useDeleteCourseMappingsOfferingIdExternalCourseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCourseMappingsOfferingIdExternalCourseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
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
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['course-mappings'](params)(params2).delete(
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

export function getGetCoursesKey() {
  return ['courses', '/courses'] as const
}

export function useGetCourses<
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.courses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCoursesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCourses<
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.courses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCoursesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoursesContentIdKey(params: Parameters<typeof client.courses>[0]) {
  return ['courses', '/courses/{contentId}', params] as const
}

export function useGetCoursesContentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoursesContentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoursesContentIdActivationsKey(params: Parameters<typeof client.courses>[0]) {
  return ['courses', '/courses/{contentId}/activations', params] as const
}

export function useGetCoursesContentIdActivations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdActivationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).activations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoursesContentIdActivations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdActivationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).activations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCoursesContentIdMetadataCategoryKey() {
  return ['courses', '/courses/{contentId}/metadata/category', 'PUT'] as const
}

export function usePutCoursesContentIdMetadataCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCoursesContentIdMetadataCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.courses>['metadata']['category']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .courses(params)
          .metadata.category.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCoursesContentIdMetadataLevelKey() {
  return ['courses', '/courses/{contentId}/metadata/level', 'PUT'] as const
}

export function usePutCoursesContentIdMetadataLevel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCoursesContentIdMetadataLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[0]
            options?: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .courses(params)
          .metadata.level.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCoursesContentIdMetadataTagsKey() {
  return ['courses', '/courses/{contentId}/metadata/tags', 'PUT'] as const
}

export function usePutCoursesContentIdMetadataTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCoursesContentIdMetadataTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .courses(params)
          .metadata.tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCoursesContentIdMetadataTopicKey() {
  return ['courses', '/courses/{contentId}/metadata/topic', 'PUT'] as const
}

export function usePutCoursesContentIdMetadataTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCoursesContentIdMetadataTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[0]
        options?: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[0]
            options?: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .courses(params)
          .metadata.topic.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCoursesContentIdPermissionsKey(params: Parameters<typeof client.courses>[0]) {
  return ['courses', '/courses/{contentId}/permissions', params] as const
}

export function useGetCoursesContentIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoursesContentIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoursesContentIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.courses(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCoursesRootContentIdPermissionsUserEmailKey() {
  return ['courses', '/courses/{rootContentId}/permissions/{userEmail}', 'POST'] as const
}

export function usePostCoursesRootContentIdPermissionsUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  params2: Parameters<ReturnType<typeof client.courses>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCoursesRootContentIdPermissionsUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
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
              ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .courses(params)
          .permissions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsKey() {
  return ['offerings', '/offerings'] as const
}

export function useGetOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsKey() {
  return ['offerings', '/offerings', 'POST'] as const
}

export function usePostOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.offerings.post>[0]
      options?: Parameters<typeof client.offerings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.offerings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.offerings.post>[0]
        options?: Parameters<typeof client.offerings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.offerings.post>[0]
            options?: Parameters<typeof client.offerings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.offerings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsCurrentKey() {
  return ['offerings', '/offerings/current'] as const
}

export function useGetOfferingsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.current.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.current.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsCurrentKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.current.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsFutureKey() {
  return ['offerings', '/offerings/future'] as const
}

export function useGetOfferingsFuture<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.future.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsFutureKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.future.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsFuture<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.future.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsFutureKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.future.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsInfoTextPatternKey(
  params: Parameters<typeof client.offerings.info>[0],
) {
  return ['offerings', '/offerings/info/{textPattern}', params] as const
}

export function useGetOfferingsInfoTextPattern<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings.info>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsInfoTextPatternKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.info(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsInfoTextPattern<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings.info>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsInfoTextPatternKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.info(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsPastKey() {
  return ['offerings', '/offerings/past'] as const
}

export function useGetOfferingsPast<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.past.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsPastKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.past.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsPast<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.past.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOfferingsPastKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.past.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsSummaryKey(
  options?: Parameters<typeof client.offerings.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/summary', keyArgs] as const
}

export function useGetOfferingsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offerings.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsSummaryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdKey(params: Parameters<typeof client.offerings>[0]) {
  return ['offerings', '/offerings/{offeringId}', params] as const
}

export function useGetOfferingsOfferingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOfferingsOfferingIdKey() {
  return ['offerings', '/offerings/{offeringId}', 'PATCH'] as const
}

export function usePatchOfferingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOfferingsOfferingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.offerings(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdActivitiesOpenresponseKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/activities/openresponse', params] as const
}

export function useGetOfferingsOfferingIdActivitiesOpenresponse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['activities']['openresponse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdActivitiesOpenresponseKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .activities.openresponse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdActivitiesOpenresponse<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['activities']['openresponse']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdActivitiesOpenresponseKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .activities.openresponse.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsActivitiesResponsesKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/activities/responses', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsActivitiesResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsActivitiesResponsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.activities.responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsActivitiesResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsActivitiesResponsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.activities.responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/comments',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsChannelsChannelIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsChannelsChannelIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsChannelsChannelIdPostsKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/posts',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsChannelsChannelIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdPostsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsChannelsChannelIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdPostsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/replies',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsChannelsChannelIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsChannelsChannelIdReplies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['channels']
            >['replies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.channels(params2)
          .replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsLearnersProgressKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/learners-progress', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsLearnersProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsLearnersProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['learners-progress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsLearnersProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsLearnersProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['learners-progress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsMarksAssignmentsKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/marks/assignments', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsMarksAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsMarksAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.marks.assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsMarksAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsMarksAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.marks.assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsMarksQuizzesKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/marks/quizzes', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsMarksQuizzes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsMarksQuizzesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.marks.quizzes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsMarksQuizzes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsMarksQuizzesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.marks.quizzes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsPulsesKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/pulses', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsPulses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).analytics.pulses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsPulses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).analytics.pulses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsPulsesResponsesKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/responses',
    params,
    keyArgs,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsPulsesResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.pulses.responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsPulsesResponses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesResponsesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.pulses.responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/{pulseId}/responses',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsPulsesPulseIdResponses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']
            >['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']
            >['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.pulses(params2)
          .responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsPulsesPulseIdResponses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']
            >['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']
            >['responses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.pulses(params2)
          .responses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsSocialNotesKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/social-notes', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsSocialNotes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSocialNotesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['social-notes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsSocialNotes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSocialNotesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['social-notes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsSubmissionsAssignmentsKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/submissions/assignments', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsSubmissionsAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.submissions.assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsSubmissionsAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics.submissions.assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/open-response/{assessmentId}',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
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
          .offerings(params)
          .analytics.submissions['open-response'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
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
          .offerings(params)
          .analytics.submissions['open-response'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/{userEmail}/assignments/{assessmentId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']
              >['assignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdKey(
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
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']
              >['assignments']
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
          .offerings(params)
          .analytics.submissions(params2)
          .assignments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']
              >['assignments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdKey(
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
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']
              >['assignments']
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
          .offerings(params)
          .analytics.submissions(params2)
          .assignments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAnalyticsUnitReactionsKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/unit-reactions', params] as const
}

export function useGetOfferingsOfferingIdAnalyticsUnitReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsUnitReactionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['unit-reactions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAnalyticsUnitReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAnalyticsUnitReactionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .analytics['unit-reactions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdAssessmentsKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/assessments', params] as const
}

export function useGetOfferingsOfferingIdAssessments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAssessmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).assessments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdAssessments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdAssessmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).assessments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdKey() {
  return ['offerings', '/offerings/{offeringId}/assessments/{assessmentId}', 'PATCH'] as const
}

export function usePatchOfferingsOfferingIdAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOfferingsOfferingIdAssessmentsAssessmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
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
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .assessments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/assessments/{assessmentId}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function useDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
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
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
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
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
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
                ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .assessments(params2)
          .documents(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/assessments/{assessmentId}/{userEmail}',
    'PATCH',
  ] as const
}

export function usePatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .assessments(params2)(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdBadgesKey(params: Parameters<typeof client.offerings>[0]) {
  return ['offerings', '/offerings/{offeringId}/badges', params] as const
}

export function useGetOfferingsOfferingIdBadges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdBadgesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdBadges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdBadgesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdChannelsKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/channels', params] as const
}

export function useGetOfferingsOfferingIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdChannelsKey() {
  return ['offerings', '/offerings/{offeringId}/channels', 'POST'] as const
}

export function usePostOfferingsOfferingIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.offerings(params).channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOfferingsOfferingIdChannelsChannelIdKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}', 'PATCH'] as const
}

export function usePatchOfferingsOfferingIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOfferingsOfferingIdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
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
              ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .channels(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdChannelsChannelIdLearnersKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/channels/{channelId}/learners',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdChannelsChannelIdLearnersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .channels(params2)
          .learners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdChannelsChannelIdLearnersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .channels(params2)
          .learners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdChannelsChannelIdLearnersKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}/learners', 'POST'] as const
}

export function usePostOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdChannelsChannelIdLearnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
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
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .channels(params2)
          .learners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdChannelsChannelIdLearnersKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}/learners', 'DELETE'] as const
}

export function useDeleteOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOfferingsOfferingIdChannelsChannelIdLearnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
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
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .channels(params2)
          .learners.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdGroupsKey(params: Parameters<typeof client.offerings>[0]) {
  return ['offerings', '/offerings/{offeringId}/groups', params] as const
}

export function useGetOfferingsOfferingIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdGroupsKey() {
  return ['offerings', '/offerings/{offeringId}/groups', 'POST'] as const
}

export function usePostOfferingsOfferingIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.offerings(params).groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdGroupsGroupIdLearnersKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/groups/{groupId}/learners',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdGroupsGroupIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdGroupsGroupIdLearnersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .groups(params2)
          .learners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdGroupsGroupIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdGroupsGroupIdLearnersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .groups(params2)
          .learners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdGroupsGroupIdLearnersKey() {
  return ['offerings', '/offerings/{offeringId}/groups/{groupId}/learners', 'POST'] as const
}

export function usePostOfferingsOfferingIdGroupsGroupIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdGroupsGroupIdLearnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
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
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .groups(params2)
          .learners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/groups/{groupId}/learners/{userEmail}',
    'DELETE',
  ] as const
}

export function useDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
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
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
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
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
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
                ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .groups(params2)
          .learners(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdLearnersPendingSubmissionKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/learners/pending-submission',
    params,
    keyArgs,
  ] as const
}

export function useGetOfferingsOfferingIdLearnersPendingSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdLearnersPendingSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .learners['pending-submission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdLearnersPendingSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdLearnersPendingSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .learners['pending-submission'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOfferingsOfferingIdMetadataCategoryKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/category', 'PUT'] as const
}

export function usePutOfferingsOfferingIdMetadataCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOfferingsOfferingIdMetadataCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.offerings>['metadata']['category']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .metadata.category.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOfferingsOfferingIdMetadataLevelKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/level', 'PUT'] as const
}

export function usePutOfferingsOfferingIdMetadataLevel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOfferingsOfferingIdMetadataLevelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .metadata.level.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOfferingsOfferingIdMetadataTagsKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/tags', 'PUT'] as const
}

export function usePutOfferingsOfferingIdMetadataTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOfferingsOfferingIdMetadataTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .metadata.tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOfferingsOfferingIdMetadataTopicKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/topic', 'PUT'] as const
}

export function usePutOfferingsOfferingIdMetadataTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOfferingsOfferingIdMetadataTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .metadata.topic.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdUsersKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/{offeringId}/users', params, keyArgs] as const
}

export function useGetOfferingsOfferingIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offerings(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdUsersKey() {
  return ['offerings', '/offerings/{offeringId}/users', 'POST'] as const
}

export function usePostOfferingsOfferingIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.offerings>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.offerings>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.offerings>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.offerings>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.offerings(params).users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdUsersMarkerEmailMarksKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{markerEmail}/marks',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersMarkerEmailMarksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .marks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersMarkerEmailMarksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .marks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdUsersMarkerEmailMarksKey() {
  return ['offerings', '/offerings/{offeringId}/users/{markerEmail}/marks', 'POST'] as const
}

export function usePostOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdUsersMarkerEmailMarksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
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
              ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .marks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdUsersMarkerEmailMarksKey() {
  return ['offerings', '/offerings/{offeringId}/users/{markerEmail}/marks', 'DELETE'] as const
}

export function useDeleteOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOfferingsOfferingIdUsersMarkerEmailMarksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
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
              ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .marks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdUsersUserEmailKey() {
  return ['offerings', '/offerings/{offeringId}/users/{userEmail}', 'DELETE'] as const
}

export function useDeleteOfferingsOfferingIdUsersUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOfferingsOfferingIdUsersUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{userEmail}/assessments/{assessmentId}',
    'DELETE',
  ] as const
}

export function useDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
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
            ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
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
            ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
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
                ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .assessments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOfferingsOfferingIdUsersUserEmailBadgesAwardKey() {
  return ['offerings', '/offerings/{offeringId}/users/{userEmail}/badges/award', 'POST'] as const
}

export function usePostOfferingsOfferingIdUsersUserEmailBadgesAward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfferingsOfferingIdUsersUserEmailBadgesAwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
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
              ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .badges.award.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{userEmail}/submissions/open-response',
    params,
    params2,
  ] as const
}

export function useGetOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['users']
            >['submissions']['open-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['users']
      >['submissions']['open-response']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['users']
            >['submissions']['open-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .submissions['open-response'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['users']
            >['submissions']['open-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['users']
      >['submissions']['open-response']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['users']
            >['submissions']['open-response']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .offerings(params)
          .users(params2)
          .submissions['open-response'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrgKey() {
  return ['org', '/org'] as const
}

export function useGetOrg<
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.org.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOrgKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.org.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrg<
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.org.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOrgKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.org.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersAllProgressKey(
  options?: Parameters<typeof client.users.all.progress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/all/progress', keyArgs] as const
}

export function useGetUsersAllProgress<
  TError = Exclude<Awaited<ReturnType<typeof client.users.all.progress.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.all.progress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersAllProgressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.all.progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersAllProgress<
  TError = Exclude<Awaited<ReturnType<typeof client.users.all.progress.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.all.progress.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersAllProgressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.all.progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserEmailKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}', params] as const
}

export function useGetUsersUserEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchUsersUserEmailKey() {
  return ['users', '/users/{userEmail}', 'PATCH'] as const
}

export function usePatchUsersUserEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserEmailBadgesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/badges', params] as const
}

export function useGetUsersUserEmailBadges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailBadgesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserEmailBadges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailBadgesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).badges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserEmailInviteEmailKey() {
  return ['users', '/users/{userEmail}/invite-email', 'POST'] as const
}

export function usePostUsersUserEmailInviteEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserEmailInviteEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          ['invite-email'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserEmailOfferingsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/offerings', params] as const
}

export function useGetUsersUserEmailOfferings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailOfferingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserEmailOfferings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailOfferingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserEmailOfferingsKey() {
  return ['users', '/users/{userEmail}/offerings', 'POST'] as const
}

export function usePostUsersUserEmailOfferings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['offerings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['offerings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserEmailOfferingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['offerings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['offerings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['offerings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['offerings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).offerings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserEmailOfferingsOfferingIdProgressKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
) {
  return ['users', '/users/{userEmail}/offerings/{offeringId}/progress', params, params2] as const
}

export function useGetUsersUserEmailOfferingsOfferingIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailOfferingsOfferingIdProgressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .offerings(params2)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserEmailOfferingsOfferingIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailOfferingsOfferingIdProgressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .offerings(params2)
          .progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersUserEmailPermissionsPermissionNameKey() {
  return ['users', '/users/{userEmail}/permissions/{permissionName}', 'POST'] as const
}

export function usePostUsersUserEmailPermissionsPermissionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersUserEmailPermissionsPermissionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['permissions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .permissions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserEmailProgressKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/progress', params] as const
}

export function useGetUsersUserEmailProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserEmailProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserEmailProgressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).progress.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersUserEmailSuspendKey() {
  return ['users', '/users/{userEmail}/suspend', 'PUT'] as const
}

export function usePutUsersUserEmailSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['suspend']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['suspend']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersUserEmailSuspendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['suspend']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['suspend']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['suspend']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['suspend']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).suspend.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserEmailTransferKey() {
  return ['users', '/users/{userEmail}/transfer', 'PATCH'] as const
}

export function usePatchUsersUserEmailTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserEmailTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).transfer.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
