import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getProjectIdKey() {
  return ['{projectId}'] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameImageKey() {
  return ['{projectId}', '/{projectId}/classify/iterations/{publishedName}/image', 'POST'] as const
}

export function usePostProjectIdClassifyIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdClassifyIterationsPublishedNameImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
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
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .classify.iterations(params2)
          .image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdClassifyIterationsPublishedNameImageNostoreKey() {
  return [
    '{projectId}',
    '/{projectId}/classify/iterations/{publishedName}/image/nostore',
    'POST',
  ] as const
}

export function usePostProjectIdClassifyIterationsPublishedNameImageNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['classify']['iterations']
            >['image']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client>['classify']['iterations']
          >['image']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client>['classify']['iterations']
          >['image']['nostore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdClassifyIterationsPublishedNameImageNostoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['classify']['iterations']
            >['image']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client>['classify']['iterations']
          >['image']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client>['classify']['iterations']
          >['image']['nostore']['post']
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
                ReturnType<typeof client>['classify']['iterations']
              >['image']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['image']['nostore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .classify.iterations(params2)
          .image.nostore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdClassifyIterationsPublishedNameUrlKey() {
  return ['{projectId}', '/{projectId}/classify/iterations/{publishedName}/url', 'POST'] as const
}

export function usePostProjectIdClassifyIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdClassifyIterationsPublishedNameUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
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
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .classify.iterations(params2)
          .url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdClassifyIterationsPublishedNameUrlNostoreKey() {
  return [
    '{projectId}',
    '/{projectId}/classify/iterations/{publishedName}/url/nostore',
    'POST',
  ] as const
}

export function usePostProjectIdClassifyIterationsPublishedNameUrlNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['classify']['iterations']
            >['url']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdClassifyIterationsPublishedNameUrlNostoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['classify']['iterations']
            >['url']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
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
                ReturnType<typeof client>['classify']['iterations']
              >['url']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['url']['nostore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .classify.iterations(params2)
          .url.nostore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdDetectIterationsPublishedNameImageKey() {
  return ['{projectId}', '/{projectId}/detect/iterations/{publishedName}/image', 'POST'] as const
}

export function usePostProjectIdDetectIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdDetectIterationsPublishedNameImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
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
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .detect.iterations(params2)
          .image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdDetectIterationsPublishedNameImageNostoreKey() {
  return [
    '{projectId}',
    '/{projectId}/detect/iterations/{publishedName}/image/nostore',
    'POST',
  ] as const
}

export function usePostProjectIdDetectIterationsPublishedNameImageNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['detect']['iterations']
            >['image']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdDetectIterationsPublishedNameImageNostoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client>['detect']['iterations']
            >['image']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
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
                ReturnType<typeof client>['detect']['iterations']
              >['image']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['image']['nostore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .detect.iterations(params2)
          .image.nostore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdDetectIterationsPublishedNameUrlKey() {
  return ['{projectId}', '/{projectId}/detect/iterations/{publishedName}/url', 'POST'] as const
}

export function usePostProjectIdDetectIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdDetectIterationsPublishedNameUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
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
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .detect.iterations(params2)
          .url.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProjectIdDetectIterationsPublishedNameUrlNostoreKey() {
  return [
    '{projectId}',
    '/{projectId}/detect/iterations/{publishedName}/url/nostore',
    'POST',
  ] as const
}

export function usePostProjectIdDetectIterationsPublishedNameUrlNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectIdDetectIterationsPublishedNameUrlNostoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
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
                ReturnType<typeof client>['detect']['iterations']
              >['url']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['url']['nostore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .detect.iterations(params2)
          .url.nostore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
