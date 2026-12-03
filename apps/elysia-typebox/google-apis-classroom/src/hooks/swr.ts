import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1CoursesKey(options?: Parameters<typeof client.v1.courses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses', keyArgs] as const
}

export function useGetV1Courses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.courses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Courses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.courses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesKey() {
  return ['v1', '/v1/courses', 'POST'] as const
}

export function usePostV1Courses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.courses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.courses.post>[0]
      options?: Parameters<typeof client.v1.courses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.courses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.courses.post>[0]
        options?: Parameters<typeof client.v1.courses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.courses.post>[0]
            options?: Parameters<typeof client.v1.courses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdAliasesKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/aliases', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAliasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdAliasesKey() {
  return ['v1', '/v1/courses/{courseId}/aliases', 'POST'] as const
}

export function usePostV1CoursesCourseIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdAliasesAliasKey() {
  return ['v1', '/v1/courses/{courseId}/aliases/{alias}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdAliasesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdAliasesAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdAnnouncementsKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/announcements', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAnnouncementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAnnouncementsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).announcements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdAnnouncementsKey() {
  return ['v1', '/v1/courses/{courseId}/announcements', 'POST'] as const
}

export function usePostV1CoursesCourseIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdAnnouncementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .announcements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdAnnouncementsIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', params, params2] as const
}

export function useGetV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAnnouncementsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .announcements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdAnnouncementsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .announcements(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdAnnouncementsIdKey() {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdAnnouncementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .announcements(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1CoursesCourseIdAnnouncementsIdKey() {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', 'PATCH'] as const
}

export function usePatchV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CoursesCourseIdAnnouncementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .announcements(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWork', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdCourseWork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).courseWork.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).courseWork.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdCourseWorkKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork', 'POST'] as const
}

export function usePostV1CoursesCourseIdCourseWork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdCourseWorkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.courses>['courseWork']
            >['studentSubmissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsKey(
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
              ReturnType<typeof client.v1.courses>['courseWork']
            >['studentSubmissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .studentSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.courses>['courseWork']
            >['studentSubmissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsKey(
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
              ReturnType<typeof client.v1.courses>['courseWork']
            >['studentSubmissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .studentSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
) {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdKey(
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .studentSubmissions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdKey(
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .studentSubmissions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdKey() {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
    'PATCH',
  ] as const
}

export function usePatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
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
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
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
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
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
                ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .studentSubmissions(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', params, params2] as const
}

export function useGetV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdCourseWorkIdKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdCourseWorkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1CoursesCourseIdCourseWorkIdKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', 'PATCH'] as const
}

export function usePatchV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CoursesCourseIdCourseWorkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWork(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkMaterialsKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdCourseWorkMaterials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkMaterialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWorkMaterials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkMaterialsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdCourseWorkMaterialsKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials', 'POST'] as const
}

export function usePostV1CoursesCourseIdCourseWorkMaterials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdCourseWorkMaterialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdCourseWorkMaterialsIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', params, params2] as const
}

export function useGetV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkMaterialsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdCourseWorkMaterialsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdCourseWorkMaterialsIdKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdCourseWorkMaterialsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1CoursesCourseIdCourseWorkMaterialsIdKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', 'PATCH'] as const
}

export function usePatchV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CoursesCourseIdCourseWorkMaterialsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .courseWorkMaterials(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdStudentsKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/students', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdStudents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdStudentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).students.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdStudents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdStudentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).students.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdStudentsKey() {
  return ['v1', '/v1/courses/{courseId}/students', 'POST'] as const
}

export function usePostV1CoursesCourseIdStudents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdStudentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).students.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdStudentsUserIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/students/{userId}', params, params2] as const
}

export function useGetV1CoursesCourseIdStudentsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdStudentsUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).students(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdStudentsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdStudentsUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).students(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdStudentsUserIdKey() {
  return ['v1', '/v1/courses/{courseId}/students/{userId}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdStudentsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdStudentsUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .students(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdTeachersKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/teachers', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdTeachers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTeachersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).teachers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdTeachers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTeachersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).teachers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdTeachersKey() {
  return ['v1', '/v1/courses/{courseId}/teachers', 'POST'] as const
}

export function usePostV1CoursesCourseIdTeachers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdTeachersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).teachers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdTeachersUserIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/teachers/{userId}', params, params2] as const
}

export function useGetV1CoursesCourseIdTeachersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTeachersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).teachers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdTeachersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTeachersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).teachers(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdTeachersUserIdKey() {
  return ['v1', '/v1/courses/{courseId}/teachers/{userId}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdTeachersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdTeachersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .teachers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdTopicsKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/topics', params, keyArgs] as const
}

export function useGetV1CoursesCourseIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTopicsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CoursesCourseIdTopicsKey() {
  return ['v1', '/v1/courses/{courseId}/topics', 'POST'] as const
}

export function usePostV1CoursesCourseIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CoursesCourseIdTopicsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).topics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesCourseIdTopicsIdKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', params, params2] as const
}

export function useGetV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTopicsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).topics(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CoursesCourseIdTopicsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).topics(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CoursesCourseIdTopicsIdKey() {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', 'DELETE'] as const
}

export function useDeleteV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesCourseIdTopicsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .topics(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1CoursesCourseIdTopicsIdKey() {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', 'PATCH'] as const
}

export function usePatchV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CoursesCourseIdTopicsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .courses(params)
          .topics(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CoursesIdKey(params: Parameters<typeof client.v1.courses>[0]) {
  return ['v1', '/v1/courses/{id}', params] as const
}

export function useGetV1CoursesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CoursesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CoursesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CoursesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.courses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1CoursesIdKey() {
  return ['v1', '/v1/courses/{id}', 'PUT'] as const
}

export function usePutV1CoursesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CoursesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1CoursesIdKey() {
  return ['v1', '/v1/courses/{id}', 'DELETE'] as const
}

export function useDeleteV1CoursesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CoursesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1CoursesIdKey() {
  return ['v1', '/v1/courses/{id}', 'PATCH'] as const
}

export function usePatchV1CoursesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CoursesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.courses>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.courses>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.courses>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.courses>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.courses(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InvitationsKey(options?: Parameters<typeof client.v1.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/invitations', keyArgs] as const
}

export function useGetV1Invitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Invitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1InvitationsKey() {
  return ['v1', '/v1/invitations', 'POST'] as const
}

export function usePostV1Invitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.invitations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.invitations.post>[0]
      options?: Parameters<typeof client.v1.invitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.invitations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.invitations.post>[0]
        options?: Parameters<typeof client.v1.invitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.invitations.post>[0]
            options?: Parameters<typeof client.v1.invitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InvitationsIdKey(params: Parameters<typeof client.v1.invitations>[0]) {
  return ['v1', '/v1/invitations/{id}', params] as const
}

export function useGetV1InvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InvitationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.invitations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InvitationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.invitations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1InvitationsIdKey() {
  return ['v1', '/v1/invitations/{id}', 'DELETE'] as const
}

export function useDeleteV1InvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1InvitationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.invitations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistrationsKey() {
  return ['v1', '/v1/registrations', 'POST'] as const
}

export function usePostV1Registrations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.registrations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.registrations.post>[0]
      options?: Parameters<typeof client.v1.registrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.registrations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.registrations.post>[0]
        options?: Parameters<typeof client.v1.registrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.registrations.post>[0]
            options?: Parameters<typeof client.v1.registrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RegistrationsRegistrationIdKey() {
  return ['v1', '/v1/registrations/{registrationId}', 'DELETE'] as const
}

export function useDeleteV1RegistrationsRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RegistrationsRegistrationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registrations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserProfilesStudentIdGuardianInvitationsKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations', params, keyArgs] as const
}

export function useGetV1UserProfilesStudentIdGuardianInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardianInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserProfilesStudentIdGuardianInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardianInvitationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UserProfilesStudentIdGuardianInvitationsKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations', 'POST'] as const
}

export function usePostV1UserProfilesStudentIdGuardianInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserProfilesStudentIdGuardianInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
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
              ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserProfilesStudentIdGuardianInvitationsInvitationIdKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
) {
  return [
    'v1',
    '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}',
    params,
    params2,
  ] as const
}

export function useGetV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardianInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardianInvitationsInvitationIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}', 'PATCH'] as const
}

export function usePatchV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardianInvitations(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserProfilesStudentIdGuardiansKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userProfiles/{studentId}/guardians', params, keyArgs] as const
}

export function useGetV1UserProfilesStudentIdGuardians<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardiansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userProfiles(params).guardians.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserProfilesStudentIdGuardians<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardiansKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userProfiles(params).guardians.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UserProfilesStudentIdGuardiansGuardianIdKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
) {
  return ['v1', '/v1/userProfiles/{studentId}/guardians/{guardianId}', params, params2] as const
}

export function useGetV1UserProfilesStudentIdGuardiansGuardianId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardiansGuardianIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardians(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserProfilesStudentIdGuardiansGuardianId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesStudentIdGuardiansGuardianIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardians(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1UserProfilesStudentIdGuardiansGuardianIdKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardians/{guardianId}', 'DELETE'] as const
}

export function useDeleteV1UserProfilesStudentIdGuardiansGuardianId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UserProfilesStudentIdGuardiansGuardianIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .userProfiles(params)
          .guardians(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserProfilesUserIdKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
) {
  return ['v1', '/v1/userProfiles/{userId}', params] as const
}

export function useGetV1UserProfilesUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userProfiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserProfilesUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserProfilesUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userProfiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
