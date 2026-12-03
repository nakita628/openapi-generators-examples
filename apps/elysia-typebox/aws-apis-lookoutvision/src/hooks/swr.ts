import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20201120Key() {
  return ['2020-11-20'] as const
}

export function getPost20201120ProjectsProjectNameDatasetsKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/datasets', 'POST'] as const
}

export function usePost20201120ProjectsProjectNameDatasets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsProjectNameDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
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
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameModelsKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/models', params, keyArgs] as const
}

export function useGet20201120ProjectsProjectNameModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20201120ProjectsProjectNameModelsKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/models', 'POST'] as const
}

export function usePost20201120ProjectsProjectNameModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsProjectNameModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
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
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsKey(
  options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-11-20', '/2020-11-20/projects', keyArgs] as const
}

export function useGet20201120Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-11-20']['projects']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20201120ProjectsKey() {
  return ['2020-11-20', '/2020-11-20/projects', 'POST'] as const
}

export function usePost20201120Projects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-11-20']['projects']['post']>[0]
      options?: Parameters<(typeof client)['2020-11-20']['projects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-11-20']['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-11-20']['projects']['post']>[0]
        options?: Parameters<(typeof client)['2020-11-20']['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-11-20']['projects']['post']>[0]
            options?: Parameters<(typeof client)['2020-11-20']['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20'].projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameDatasetsDatasetTypeKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}',
    params,
    params2,
  ] as const
}

export function useGet20201120ProjectsProjectNameDatasetsDatasetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameDatasetsDatasetTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameDatasetsDatasetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameDatasetsDatasetTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20201120ProjectsProjectNameDatasetsDatasetTypeKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}',
    'DELETE',
  ] as const
}

export function useDelete20201120ProjectsProjectNameDatasetsDatasetType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20201120ProjectsProjectNameDatasetsDatasetTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['delete']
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
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameModelsModelVersionKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}',
    params,
    params2,
  ] as const
}

export function useGet20201120ProjectsProjectNameModelsModelVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelsModelVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameModelsModelVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelsModelVersionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20201120ProjectsProjectNameModelsModelVersionKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}',
    'DELETE',
  ] as const
}

export function useDelete20201120ProjectsProjectNameModelsModelVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20201120ProjectsProjectNameModelsModelVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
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
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
) {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}', params] as const
}

export function useGet20201120ProjectsProjectName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20201120ProjectsProjectNameKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}', 'DELETE'] as const
}

export function useDelete20201120ProjectsProjectName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20201120ProjectsProjectNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameModelpackagingjobsJobNameKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
) {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/modelpackagingjobs/{jobName}',
    params,
    params2,
  ] as const
}

export function useGet20201120ProjectsProjectNameModelpackagingjobsJobName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelpackagingjobsJobNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .modelpackagingjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameModelpackagingjobsJobName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelpackagingjobsJobNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .modelpackagingjobs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/detect#Content-Type',
    'POST',
  ] as const
}

export function usePost20201120ProjectsProjectNameModelsModelVersionDetectContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['models']
        >['detect#Content-Type']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['detect#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['detect#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['detect#Content-Type']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20201120ProjectsProjectNameModelsModelVersionDetectContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['detect#Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['detect#Content-Type']['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['detect#Content-Type']['post']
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
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['detect#Content-Type']['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['detect#Content-Type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          ['detect#Content-Type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameDatasetsDatasetTypeEntriesKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>['entries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}/entries',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20201120ProjectsProjectNameDatasetsDatasetTypeEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
      >['entries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameDatasetsDatasetTypeEntriesKey(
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
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameDatasetsDatasetTypeEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
      >['entries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameDatasetsDatasetTypeEntriesKey(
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
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/datasets/{datasetType}/entries',
    'PATCH',
  ] as const
}

export function usePatch20201120ProjectsProjectNameDatasetsDatasetTypeEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
        >['entries']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatch20201120ProjectsProjectNameDatasetsDatasetTypeEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
            >['entries']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
          >['entries']['patch']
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
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['entries']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['datasets']
              >['entries']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .datasets(params2)
          .entries.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120ProjectsProjectNameModelpackagingjobsKey(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/modelpackagingjobs',
    params,
    keyArgs,
  ] as const
}

export function useGet20201120ProjectsProjectNameModelpackagingjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelpackagingjobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .modelpackagingjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120ProjectsProjectNameModelpackagingjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120ProjectsProjectNameModelpackagingjobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .modelpackagingjobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20201120ProjectsProjectNameModelpackagingjobsKey() {
  return ['2020-11-20', '/2020-11-20/projects/{projectName}/modelpackagingjobs', 'POST'] as const
}

export function usePost20201120ProjectsProjectNameModelpackagingjobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsProjectNameModelpackagingjobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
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
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-11-20']['projects']>['modelpackagingjobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .modelpackagingjobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20201120TagsResourceArnKey(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
) {
  return ['2020-11-20', '/2020-11-20/tags/{resourceArn}', params] as const
}

export function useGet20201120TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20201120TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20201120TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-11-20'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20201120TagsResourceArnKey() {
  return ['2020-11-20', '/2020-11-20/tags/{resourceArn}', 'POST'] as const
}

export function usePost20201120TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-11-20']['tags']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20'].tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20201120ProjectsProjectNameModelsModelVersionStartKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/start',
    'POST',
  ] as const
}

export function usePost20201120ProjectsProjectNameModelsModelVersionStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['start']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsProjectNameModelsModelVersionStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['start']['post']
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
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20201120ProjectsProjectNameModelsModelVersionStopKey() {
  return [
    '2020-11-20',
    '/2020-11-20/projects/{projectName}/models/{modelVersion}/stop',
    'POST',
  ] as const
}

export function usePost20201120ProjectsProjectNameModelsModelVersionStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-11-20']['projects']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-11-20']['projects']>['models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20201120ProjectsProjectNameModelsModelVersionStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-11-20']['projects']>['models']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-11-20']['projects']>['models']
          >['stop']['post']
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
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-11-20']['projects']>['models']
              >['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-11-20']
          .projects(params)
          .models(params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
