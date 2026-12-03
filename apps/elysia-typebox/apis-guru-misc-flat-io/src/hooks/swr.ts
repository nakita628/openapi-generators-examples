import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getClassesKey() {
  return ['classes'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getScoresKey() {
  return ['scores'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getGetClassesKey(options?: Parameters<typeof client.classes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classes', '/classes', keyArgs] as const
}

export function useGetClasses<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClasses<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.classes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClassesKey() {
  return ['classes', '/classes', 'POST'] as const
}

export function usePostClasses<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.classes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.classes.post>[0]
      options?: Parameters<typeof client.classes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.classes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.classes.post>[0]
        options?: Parameters<typeof client.classes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.classes.post>[0]
            options?: Parameters<typeof client.classes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClassesEnrollEnrollmentCodeKey() {
  return ['classes', '/classes/enroll/{enrollmentCode}', 'POST'] as const
}

export function usePostClassesEnrollEnrollmentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes.enroll>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesEnrollEnrollmentCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[0]
            options?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes.enroll(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassKey(params: Parameters<typeof client.classes>[0]) {
  return ['classes', '/classes/{class}', params] as const
}

export function useGetClassesClass<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClassesClassKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClass<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetClassesClassKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClassesClassKey() {
  return ['classes', '/classes/{class}', 'PUT'] as const
}

export function usePutClassesClass<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.classes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClassesClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.classes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.classes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.classes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClassesClassActivateKey() {
  return ['classes', '/classes/{class}/activate', 'POST'] as const
}

export function usePostClassesClassActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesClassActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes(params).activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClassesClassArchiveKey() {
  return ['classes', '/classes/{class}/archive', 'POST'] as const
}

export function usePostClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesClassArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes(params).archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClassesClassArchiveKey() {
  return ['classes', '/classes/{class}/archive', 'DELETE'] as const
}

export function useDeleteClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClassesClassArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes(params).archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsKey(params: Parameters<typeof client.classes>[0]) {
  return ['classes', '/classes/{class}/assignments', params] as const
}

export function useGetClassesClassAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes(params).assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.classes(params).assignments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClassesClassAssignmentsKey() {
  return ['classes', '/classes/{class}/assignments', 'POST'] as const
}

export function usePostClassesClassAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesClassAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.classes(params).assignments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClassesClassAssignmentsAssignmentArchiveKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/archive', 'POST'] as const
}

export function usePostClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesClassAssignmentsAssignmentArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClassesClassAssignmentsAssignmentArchiveKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/archive', 'DELETE'] as const
}

export function useDeleteClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClassesClassAssignmentsAssignmentArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .archive.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostClassesClassAssignmentsAssignmentCopyKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/copy', 'POST'] as const
}

export function usePostClassesClassAssignmentsAssignmentCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostClassesClassAssignmentsAssignmentCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions',
    params,
    params2,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/submissions', 'PUT'] as const
}

export function usePutClassesClassAssignmentsAssignmentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClassesClassAssignmentsAssignmentSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsCsvKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/csv',
    params,
    params2,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissionsCsv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsCsvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissionsCsv<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsCsvKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['csv']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsExcelKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/excel',
    params,
    params2,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissionsExcel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['excel']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsExcelKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['excel']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.excel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissionsExcel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['excel']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsExcelKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.classes>['assignments']
            >['submissions']['excel']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions.excel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    'PUT',
  ] as const
}

export function usePutClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['put']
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
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    'DELETE',
  ] as const
}

export function useDeleteClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    params,
    params2,
    params3,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsKey(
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsKey(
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    'POST',
  ] as const
}

export function usePostClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['post']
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
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    'PUT',
  ] as const
}

export function usePutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
            >['put']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
            >['put']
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['put']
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
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .comments(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    'DELETE',
  ] as const
}

export function useDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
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
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .comments(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/history',
    params,
    params2,
    params3,
  ] as const
}

export function useGetClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryKey(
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryKey(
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
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .assignments(params2)
          .submissions(params3)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetClassesClassStudentsUserSubmissionsKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
) {
  return ['classes', '/classes/{class}/students/{user}/submissions', params, params2] as const
}

export function useGetClassesClassStudentsUserSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassStudentsUserSubmissionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .students(params2)
          .submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClassesClassStudentsUserSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClassesClassStudentsUserSubmissionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .classes(params)
          .students(params2)
          .submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutClassesClassUsersUserKey() {
  return ['classes', '/classes/{class}/users/{user}', 'PUT'] as const
}

export function usePutClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutClassesClassUsersUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .users(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteClassesClassUsersUserKey() {
  return ['classes', '/classes/{class}/users/{user}', 'DELETE'] as const
}

export function useDeleteClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteClassesClassUsersUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .classes(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function useGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollectionsKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collections.post>[0]
        options?: Parameters<typeof client.collections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collections.post>[0]
            options?: Parameters<typeof client.collections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsCollectionKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection}', params, keyArgs] as const
}

export function useGetCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCollectionsCollectionKey() {
  return ['collections', '/collections/{collection}', 'PUT'] as const
}

export function usePutCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCollectionsCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.collections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.collections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCollectionsCollectionKey() {
  return ['collections', '/collections/{collection}', 'DELETE'] as const
}

export function useDeleteCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCollectionsCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsCollectionScoresKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection}/scores', params, keyArgs] as const
}

export function useGetCollectionsCollectionScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCollectionsCollectionScoresScoreKey() {
  return ['collections', '/collections/{collection}/scores/{score}', 'PUT'] as const
}

export function usePutCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCollectionsCollectionScoresScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['scores']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .collections(params)
          .scores(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCollectionsCollectionScoresScoreKey() {
  return ['collections', '/collections/{collection}/scores/{score}', 'DELETE'] as const
}

export function useDeleteCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCollectionsCollectionScoresScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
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
              ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .collections(params)
          .scores(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCollectionsCollectionUntrashKey() {
  return ['collections', '/collections/{collection}/untrash', 'POST'] as const
}

export function usePostCollectionsCollectionUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsCollectionUntrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[0]
        options?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections(params).untrash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsGroupKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{group}', params] as const
}

export function useGetGroupsGroup<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsGroupKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroup<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsGroupKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsGroupScoresKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group}/scores', params, keyArgs] as const
}

export function useGetGroupsGroupScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGroupsGroupUsersKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group}/users', params, keyArgs] as const
}

export function useGetGroupsGroupUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsGroupUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsGroupUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMeKey(options?: Parameters<typeof client.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me', keyArgs] as const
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
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeKey(clientOptions) : customKey) : null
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
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMeKey(clientOptions) : customKey) : null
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

export function getGetOrganizationsInvitationsKey(
  options?: Parameters<typeof client.organizations.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/invitations', keyArgs] as const
}

export function useGetOrganizationsInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.invitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.invitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsInvitationsKey() {
  return ['organizations', '/organizations/invitations', 'POST'] as const
}

export function usePostOrganizationsInvitations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.invitations.post>[0]
      options?: Parameters<typeof client.organizations.invitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organizations.invitations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.invitations.post>[0]
        options?: Parameters<typeof client.organizations.invitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.invitations.post>[0]
            options?: Parameters<typeof client.organizations.invitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.invitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsInvitationsInvitationKey() {
  return ['organizations', '/organizations/invitations/{invitation}', 'DELETE'] as const
}

export function useDeleteOrganizationsInvitationsInvitation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsInvitationsInvitationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations
          .invitations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsLtiCredentialsKey() {
  return ['organizations', '/organizations/lti/credentials'] as const
}

export function useGetOrganizationsLtiCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.lti.credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsLtiCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.lti.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsLtiCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.lti.credentials.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsLtiCredentialsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.lti.credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsLtiCredentialsKey() {
  return ['organizations', '/organizations/lti/credentials', 'POST'] as const
}

export function usePostOrganizationsLtiCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.lti.credentials.post>[0]
      options?: Parameters<typeof client.organizations.lti.credentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsLtiCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.lti.credentials.post>[0]
        options?: Parameters<typeof client.organizations.lti.credentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.lti.credentials.post>[0]
            options?: Parameters<typeof client.organizations.lti.credentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.lti.credentials.post(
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

export function getDeleteOrganizationsLtiCredentialsCredentialsKey() {
  return ['organizations', '/organizations/lti/credentials/{credentials}', 'DELETE'] as const
}

export function useDeleteOrganizationsLtiCredentialsCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.lti.credentials>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsLtiCredentialsCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.lti.credentials>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.lti
          .credentials(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsUsersKey(
  options?: Parameters<typeof client.organizations.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/users', keyArgs] as const
}

export function useGetOrganizationsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsUsersKey() {
  return ['organizations', '/organizations/users', 'POST'] as const
}

export function usePostOrganizationsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.users.post>[0]
      options?: Parameters<typeof client.organizations.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.users.post>[0]
        options?: Parameters<typeof client.organizations.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.users.post>[0]
            options?: Parameters<typeof client.organizations.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsUsersCountKey(
  options?: Parameters<typeof client.organizations.users.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/users/count', keyArgs] as const
}

export function useGetOrganizationsUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.users.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.users.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.organizations.users.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsUsersCount<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.organizations.users.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.users.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.organizations.users.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsUsersUserKey() {
  return ['organizations', '/organizations/users/{user}', 'PUT'] as const
}

export function usePutOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsUsersUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.organizations.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsUsersUserKey() {
  return ['organizations', '/organizations/users/{user}', 'DELETE'] as const
}

export function useDeleteOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsUsersUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations
          .users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScoresKey() {
  return ['scores', '/scores', 'POST'] as const
}

export function usePostScores<
  TError = Exclude<Awaited<ReturnType<typeof client.scores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scores.post>[0]
      options?: Parameters<typeof client.scores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scores.post>[0]
        options?: Parameters<typeof client.scores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scores.post>[0]
            options?: Parameters<typeof client.scores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}', params, keyArgs] as const
}

export function useGetScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutScoresScoreKey() {
  return ['scores', '/scores/{score}', 'PUT'] as const
}

export function usePutScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScoresScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['put']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScoresScoreKey() {
  return ['scores', '/scores/{score}', 'DELETE'] as const
}

export function useDeleteScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScoresScoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scores>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreCollaboratorsKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/collaborators', params, keyArgs] as const
}

export function useGetScoresScoreCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCollaboratorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCollaboratorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScoresScoreCollaboratorsKey() {
  return ['scores', '/scores/{score}/collaborators', 'POST'] as const
}

export function usePostScoresScoreCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreCollaboratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .collaborators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreCollaboratorsCollaboratorKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scores',
    '/scores/{score}/collaborators/{collaborator}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetScoresScoreCollaboratorsCollaborator<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCollaboratorsCollaboratorKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .scores(params)
          .collaborators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreCollaboratorsCollaborator<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCollaboratorsCollaboratorKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .scores(params)
          .collaborators(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteScoresScoreCollaboratorsCollaboratorKey() {
  return ['scores', '/scores/{score}/collaborators/{collaborator}', 'DELETE'] as const
}

export function useDeleteScoresScoreCollaboratorsCollaborator<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScoresScoreCollaboratorsCollaboratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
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
              ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .collaborators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreCommentsKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/comments', params, keyArgs] as const
}

export function useGetScoresScoreComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScoresScoreCommentsKey() {
  return ['scores', '/scores/{score}/comments', 'POST'] as const
}

export function usePostScoresScoreComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['comments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['comments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['comments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['comments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['comments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutScoresScoreCommentsCommentKey() {
  return ['scores', '/scores/{score}/comments/{comment}', 'PUT'] as const
}

export function usePutScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScoresScoreCommentsCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .comments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScoresScoreCommentsCommentKey() {
  return ['scores', '/scores/{score}/comments/{comment}', 'DELETE'] as const
}

export function useDeleteScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScoresScoreCommentsCommentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['comments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .comments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutScoresScoreCommentsCommentResolvedKey() {
  return ['scores', '/scores/{score}/comments/{comment}/resolved', 'PUT'] as const
}

export function usePutScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScoresScoreCommentsCommentResolvedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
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
              ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .comments(params2)
          .resolved.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScoresScoreCommentsCommentResolvedKey() {
  return ['scores', '/scores/{score}/comments/{comment}/resolved', 'DELETE'] as const
}

export function useDeleteScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScoresScoreCommentsCommentResolvedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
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
              ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .comments(params2)
          .resolved.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScoresScoreForkKey() {
  return ['scores', '/scores/{score}/fork', 'POST'] as const
}

export function usePostScoresScoreFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['fork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['fork']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreForkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['fork']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['fork']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['fork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['fork']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).fork.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreRevisionsKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/revisions', params, keyArgs] as const
}

export function useGetScoresScoreRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScoresScoreRevisionsKey() {
  return ['scores', '/scores/{score}/revisions', 'POST'] as const
}

export function usePostScoresScoreRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreRevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).revisions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreRevisionsRevisionKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
) {
  return ['scores', '/scores/{score}/revisions/{revision}', params, params2] as const
}

export function useGetScoresScoreRevisionsRevision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsRevisionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).revisions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreRevisionsRevision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsRevisionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).revisions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScoresScoreRevisionsRevisionFormatKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scores',
    '/scores/{score}/revisions/{revision}/{format}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetScoresScoreRevisionsRevisionFormat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsRevisionFormatKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .scores(params)
          .revisions(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreRevisionsRevisionFormat<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreRevisionsRevisionFormatKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .scores(params)
          .revisions(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScoresScoreSubmissionsKey(params: Parameters<typeof client.scores>[0]) {
  return ['scores', '/scores/{score}/submissions', params] as const
}

export function useGetScoresScoreSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreSubmissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreSubmissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreSubmissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).submissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetScoresScoreTracksKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/tracks', params, keyArgs] as const
}

export function useGetScoresScoreTracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreTracksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).tracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreTracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreTracksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).tracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScoresScoreTracksKey() {
  return ['scores', '/scores/{score}/tracks', 'POST'] as const
}

export function usePostScoresScoreTracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreTracksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).tracks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScoresScoreTracksTrackKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/tracks/{track}', params, params2, keyArgs] as const
}

export function useGetScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreTracksTrackKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).tracks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScoresScoreTracksTrackKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scores(params).tracks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutScoresScoreTracksTrackKey() {
  return ['scores', '/scores/{score}/tracks/{track}', 'PUT'] as const
}

export function usePutScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScoresScoreTracksTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .tracks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteScoresScoreTracksTrackKey() {
  return ['scores', '/scores/{score}/tracks/{track}', 'DELETE'] as const
}

export function useDeleteScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteScoresScoreTracksTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .scores(params)
          .tracks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScoresScoreUntrashKey() {
  return ['scores', '/scores/{score}/untrash', 'POST'] as const
}

export function usePostScoresScoreUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScoresScoreUntrashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[0]
        options?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[0]
            options?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scores(params).untrash.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user}', params] as const
}

export function useGetUsersUser<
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
    enabled !== false ? (customKey === undefined ? getGetUsersUserKey(params) : customKey) : null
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

export function useImmutableGetUsersUser<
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
    enabled !== false ? (customKey === undefined ? getGetUsersUserKey(params) : customKey) : null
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

export function getGetUsersUserLikesKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user}/likes', params, keyArgs] as const
}

export function useGetUsersUserLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserLikesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserLikesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersUserScoresKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user}/scores', params, keyArgs] as const
}

export function useGetUsersUserScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserScores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersUserScoresKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).scores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
