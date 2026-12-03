import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getPostCmsSourceCode202609ExtractAsyncKey() {
  return ['cms', '/cms/source-code/2026-09/extract/async', 'POST'] as const
}

export function usePostCmsSourceCode202609ExtractAsync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>[0]
      options?: Parameters<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsSourceCode202609ExtractAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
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
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['source-code']['2026-09'].extract.async.post(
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

export function getGetCmsSourceCode202609ExtractAsyncTasksTaskIdStatusKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
) {
  return ['cms', '/cms/source-code/2026-09/extract/async/tasks/{taskId}/status', params] as const
}

export function useGetCmsSourceCode202609ExtractAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609ExtractAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']['2026-09'].extract.async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsSourceCode202609ExtractAsyncTasksTaskIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
      >['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609ExtractAsyncTasksTaskIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
            >['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']['2026-09'].extract.async
          .tasks(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsSourceCode202609EnvironmentContentPathKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
) {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', params, params2] as const
}

export function useGetCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609EnvironmentContentPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .content(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609EnvironmentContentPathKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .content(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCmsSourceCode202609EnvironmentContentPathKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'PUT'] as const
}

export function usePutCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsSourceCode202609EnvironmentContentPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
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
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .content(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsSourceCode202609EnvironmentContentPathKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'POST'] as const
}

export function usePostCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsSourceCode202609EnvironmentContentPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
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
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .content(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCmsSourceCode202609EnvironmentContentPathKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'DELETE'] as const
}

export function useDeleteCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsSourceCode202609EnvironmentContentPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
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
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .content(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsSourceCode202609EnvironmentMetadataPathKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/source-code/2026-09/{environment}/metadata/{path}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCmsSourceCode202609EnvironmentMetadataPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609EnvironmentMetadataPathKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .metadata(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsSourceCode202609EnvironmentMetadataPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsSourceCode202609EnvironmentMetadataPathKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .metadata(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsSourceCode202609EnvironmentValidatePathKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/validate/{path}', 'POST'] as const
}

export function usePostCmsSourceCode202609EnvironmentValidatePath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsSourceCode202609EnvironmentValidatePathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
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
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['source-code']
          ['2026-09'](params)
          .validate(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
